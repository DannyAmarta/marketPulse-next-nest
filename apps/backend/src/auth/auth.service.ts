import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { hash, verify } from 'argon2';
import { SignInInput } from './dto/signin.input';
import { JwtService } from '@nestjs/jwt';
import { AuthJwtPayload } from './types/auth-jwtPayload';
import { User } from '@prisma/client';


@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwtService: JwtService) {}

  async validateLocalUser({email, password}: SignInInput) {
    const user = await this.prisma.user.findUnique({
      where:{
        email
      }
    })
    if (!user) throw new UnauthorizedException("User not found")
    
    const passwordMatched = await verify(user.password, password)

    if (!passwordMatched) throw new UnauthorizedException("Invalid credentials")

    return user;
  }

  async generateAccessToken(userId: string){
    const payload: AuthJwtPayload = {sub: userId}
    return await this.jwtService.signAsync(payload, {
      expiresIn: process.env.JWT_ACCESS_EXPIRES_IN as any
    });
  }
  async generateRefreshToken(userId: string){
    return await this.jwtService.signAsync(
      { sub: userId, type: 'refresh' },
      { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN as any},
    )
  }
  
  async login(user: User){
    const refreshToken = await this.generateRefreshToken(user.id);
    const refreshHash = await hash(refreshToken);
    
    const session = await this.prisma.session.create({
      data:{
        userId: user.id,
        refreshHash,
        expiresAt: new Date(
          Date.now() + Number(process.env.JWT_REFRESH_EXPIRES_IN) * 1000
        )
      }
    })

    const accessToken = await this.generateAccessToken(user.id);

    return {
      id: user.id,
      name: user.name,
      accessToken,
      refreshToken
    }
  }

  async validateJwtUser(userId: string){
    const user = await this.prisma.user.findUnique({
      where:{
        id: userId
      }
    })

    if(!user) throw new UnauthorizedException("User not found")

    return {id: userId};
  }

  async refresh(refreshToken: string){
    let payload: any;

    // 1. verify refresh token signature
    try{
      payload = this.jwtService.verify(refreshToken);
    } catch {
      throw new UnauthorizedException('Invalid refresh token')
    }

    if (payload.type !== 'refresh'){
      throw new UnauthorizedException('Invalid token type')
    }

    // 2. load all sessions for user
    const sessions = await this.prisma.session.findMany({
      where: {
        userId: payload.sub
      }
    })

    // 3. find matching session by hash
    let matchedSession: (typeof sessions)[number] | null = null;

    for(const s of sessions){
      const ok = await verify(s.refreshHash, refreshToken);
      if(ok){
        matchedSession = s;
        break;
      }
    }

    if (!matchedSession) {
      throw new UnauthorizedException('Session not found');
    }
    if (matchedSession.expiresAt < new Date()) {
      throw new UnauthorizedException('Session expired');
    }

     // 4. issue NEW ACCESS TOKEN
    const newAccessToken = await this.generateRefreshToken(payload.sub);
    return{
      accessToken: newAccessToken
    }
  }

  async logout(refreshToken: string){
    let payload: any;
    try{
      payload = this.jwtService.verify(refreshToken);
    } catch {
      return { ok: true };
    }

    const sessions = await this.prisma.session.findMany({
      where:{
        userId: payload.sub
      }
    })

    for(const s of sessions){
      const ok = await verify(s.refreshHash, refreshToken);
      if(ok){
        await this.prisma.session.delete({
          where:{
            id: s.id
          }
        })
        break;
      }
    }

    return { ok: true };
  }
}
