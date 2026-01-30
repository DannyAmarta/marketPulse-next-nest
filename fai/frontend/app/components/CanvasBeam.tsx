"use client";

import { useEffect, useRef } from "react";

export default function CanvasBeam() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const canvas = ref.current;
    let gl = canvas.getContext("webgl");
    if (!gl) {
      // no WebGL, nothing to do
      return;
    }

    let raf = 0;
    let start = performance.now();

    // clamp DPR for performance
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const w = Math.max(1, Math.floor(window.innerWidth * DPR));
      const h = Math.max(1, Math.floor(window.innerHeight * DPR));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";
        gl.viewport(0, 0, w, h);
      }
    };

    // simple shaders
    const vert = `
      attribute vec2 position;
      varying vec2 v_uv;
      void main() {
        v_uv = position * 0.5 + 0.5;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const frag = `
      precision mediump float;
      varying vec2 v_uv;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform float u_scroll;
      uniform vec2 u_resolution;

      // hash / noise (iq)
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123); }
      float noise(vec2 p){
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f*f*(3.0-2.0*f);
        return mix(mix(hash(i + vec2(0.0,0.0)), hash(i + vec2(1.0,0.0)), u.x),
                   mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x), u.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        v += a * noise(p);
        p *= 2.0;
        a *= 0.5;
        v += a * noise(p);
        p *= 2.0;
        a *= 0.5;
        v += a * noise(p);
        p *= 2.0;
        a *= 0.5;
        v += a * noise(p);
        p *= 2.0;
        a *= 0.5;
        v += a * noise(p);
        return v;
      }

      void main() {
        vec2 uv = v_uv;
        vec2 pos = uv * u_resolution;
        float aspect = u_resolution.x / u_resolution.y;

        // center line coordinate (0..1)
        float cx = 0.5;
        float dx = (uv.x - cx) * aspect;

        // core intensity (sharp central column) - brighter and wider
        float core = 1.0 - smoothstep(0.0, 0.035 * aspect, abs(dx));
        core = pow(max(0.0, core), 1.5);

        // moving vertical waterfall bands via fbm with time
        float t = u_time * 0.001;
        float flow = fbm(vec2(uv.x * 8.0 + t*0.8, uv.y * 4.0 - t*0.7));
        float flow2 = fbm(vec2(uv.x * 14.0 - t*1.2, uv.y * 3.0 + t*0.6));
        float flow3 = fbm(vec2(uv.x * 20.0 + t*1.5, uv.y * 5.0 - t*0.9));

        // energy pulses traveling down
        float pulse1 = sin(uv.y * 8.0 - t * 2.0) * 0.5 + 0.5;
        float pulse2 = sin(uv.y * 12.0 - t * 3.5) * 0.5 + 0.5;
        pulse1 = pow(max(0.0, pulse1), 8.0);
        pulse2 = pow(max(0.0, pulse2), 12.0);

        // band masks - multiple layers
        float band = smoothstep(0.15, 0.0, abs(dx - (flow-0.5)*0.1));
        float band2 = smoothstep(0.18, 0.0, abs(dx - (flow2-0.5)*0.08));
        float band3 = smoothstep(0.12, 0.0, abs(dx - (flow3-0.5)*0.06));

        // Enhanced color scheme - emerald/cyan/electric blue
        vec3 colorCore = vec3(0.9, 1.0, 1.0);
        vec3 colA = vec3(0.0, 0.95, 0.7);
        vec3 colB = vec3(0.2, 1.0, 0.95);
        vec3 colC = vec3(0.4, 0.9, 1.0);
        vec3 colD = vec3(0.0, 0.7, 0.5);

        // Mix colors with flow patterns
        vec3 waterfall = mix(colA, colB, flow) * band * 1.2 
                       + mix(colB, colC, flow2) * band2 * 1.1
                       + mix(colD, colA, flow3) * band3 * 0.9;

        // Add energy pulses with bright colors
        waterfall += vec3(0.3, 1.0, 0.9) * pulse1 * core * 0.8;
        waterfall += vec3(0.5, 1.0, 1.0) * pulse2 * core * 0.6;

        // Enhanced particle system
        float particles = noise(uv * 180.0 + t*0.3);
        float particles2 = noise(uv * 250.0 - t*0.5);
        float speck = smoothstep(0.97, 1.0, particles) * 0.15;
        float speck2 = smoothstep(0.98, 1.0, particles2) * 0.12;

        // Mouse interaction - create ripple effect
        vec2 mouseUV = vec2(u_mouse.x, 1.0 - u_mouse.y);
        float mouseDist = length(uv - mouseUV);
        float mouseRipple = sin(mouseDist * 20.0 - t * 3.0) * 0.5 + 0.5;
        mouseRipple *= smoothstep(0.5, 0.0, mouseDist);
        mouseRipple = pow(max(0.0, mouseRipple), 3.0);

        // combine
        vec3 col = colorCore * core * 0.8 
                 + waterfall * (band + band2 + band3) * 0.7 
                 + (speck + speck2) * vec3(0.4, 1.0, 0.9);

        // Add mouse interaction glow
        col += vec3(0.2, 0.8, 0.7) * mouseRipple * 0.4;

        // Enhanced glow based on distance - wider and brighter
        float glow = exp(-abs(dx) * 18.0);
        col += vec3(0.05, 0.15, 0.12) * glow * 1.2;

        // Add scroll-based intensity boost
        col *= (1.0 + u_scroll * 0.3);

        // tone map + gamma - brighter overall
        col = 1.0 - exp(-col * 2.0);
        col = pow(col, vec3(0.85));

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    // compile helpers
    const compile = (type: number, src: string) => {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS)) {
        const log = gl!.getShaderInfoLog(s);
        console.error('Shader compilation failed:', log);
        console.error('Shader source:', src);
      }
      return s;
    };

    const v = compile(gl.VERTEX_SHADER, vert);
    const f = compile(gl.FRAGMENT_SHADER, frag);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, v);
    gl.attachShader(prog, f);
    gl.bindAttribLocation(prog, 0, "position");
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(prog);
      console.error('Program linking failed:', log);
    }

    // full-screen triangle
    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    const verts = new Float32Array([-1, -1, 3, -1, -1, 3]);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);

    const u_time = gl.getUniformLocation(prog, "u_time");
    const u_resolution = gl.getUniformLocation(prog, "u_resolution");
    const u_mouse = gl.getUniformLocation(prog, "u_mouse");
    const u_scroll = gl.getUniformLocation(prog, "u_scroll");

    let mouse = { x: 0.5, y: 0.5 };
    let scrollY = 0.0;

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / rect.width;
      mouse.y = (e.clientY - rect.top) / rect.height;
    };
    const onScroll = () => {
      const denom = Math.max(1, document.body.scrollHeight - window.innerHeight);
      scrollY = Math.min(1, window.scrollY / denom);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll);

    const render = (now: number) => {
      resize();
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(prog);
      gl.enableVertexAttribArray(0);
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(u_time, now - start);
      gl.uniform2f(u_resolution, canvas.width, canvas.height);
      if (u_mouse) gl.uniform2f(u_mouse, mouse.x, mouse.y);
      if (u_scroll) gl.uniform1f(u_scroll, scrollY);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(render);
    };

    // pause when hidden
    const onVis = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        start = performance.now();
        raf = requestAnimationFrame(render);
      }
    };

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);

    resize();
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      try {
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      } catch { }
    };
  }, []);

  return (
    <canvas
      ref={ref}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
        opacity: 0.65,
      }}
    />
  );
}

