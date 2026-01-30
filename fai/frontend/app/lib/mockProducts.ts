export type MockProduct = {
  id: string;
  title: string;
  brand: string;
  category: string;
  price: number;
  lowestPrice: number;
  retailerCount: number;
  image?: string;
};

export const MOCK_PRODUCTS: MockProduct[] = [
  {
    id: "mp-1001",
    title: "UltraNoise Headphones Pro",
    brand: "Acousta",
    category: "Electronics",
    price: 199.99,
    lowestPrice: 179.99,
    retailerCount: 6,
    image: "/file.svg",
  },
  {
    id: "mp-1002",
    title: "AirFlow Standing Fan 3000",
    brand: "BreezeCo",
    category: "Home",
    price: 59.5,
    lowestPrice: 49.99,
    retailerCount: 4,
    image: "/globe.svg",
  },
  {
    id: "mp-1003",
    title: "ZenBlend Coffee Maker",
    brand: "Caffeina",
    category: "Appliances",
    price: 129.0,
    lowestPrice: 119.0,
    retailerCount: 5,
    image: "/next.svg",
  },
  {
    id: "mp-1004",
    title: "TrailRunner 2.0 Shoes",
    brand: "Stride",
    category: "Sporting",
    price: 89.99,
    lowestPrice: 79.99,
    retailerCount: 7,
    image: "/vercel.svg",
  },
  {
    id: "mp-1005",
    title: "PixelView 24\" Monitor",
    brand: "ViewMax",
    category: "Electronics",
    price: 229.0,
    lowestPrice: 209.0,
    retailerCount: 3,
    image: "/window.svg",
  },
  {
    id: "mp-1006",
    title: "SmartTherm WiFi Thermostat",
    brand: "Therma",
    category: "Home",
    price: 149.99,
    lowestPrice: 139.99,
    retailerCount: 4,
    image: "/file.svg",
  },
  {
    id: "mp-1007",
    title: "AeroMix Hand Blender",
    brand: "Caffeina",
    category: "Appliances",
    price: 39.99,
    lowestPrice: 34.99,
    retailerCount: 6,
    image: "/globe.svg",
  },
  {
    id: "mp-1008",
    title: "Orbit Smartwatch S",
    brand: "TimeX",
    category: "Electronics",
    price: 179.99,
    lowestPrice: 159.99,
    retailerCount: 8,
    image: "/next.svg",
  },
  {
    id: "mp-1009",
    title: "ComfyCloud Pillow",
    brand: "SleepWell",
    category: "Home",
    price: 29.99,
    lowestPrice: 24.99,
    retailerCount: 10,
    image: "/vercel.svg",
  },
  {
    id: "mp-1010",
    title: "ZenBrew Espresso Machine",
    brand: "Caffeina",
    category: "Appliances",
    price: 349.0,
    lowestPrice: 329.0,
    retailerCount: 2,
    image: "/window.svg",
  },
  {
    id: "mp-1011",
    title: "TrailGuard MTB Helmet",
    brand: "Stride",
    category: "Sporting",
    price: 59.99,
    lowestPrice: 49.99,
    retailerCount: 5,
    image: "/file.svg",
  },
  {
    id: "mp-1012",
    title: "StudioMic USB Condenser",
    brand: "Acousta",
    category: "Electronics",
    price: 129.99,
    lowestPrice: 119.99,
    retailerCount: 3,
    image: "/globe.svg",
  },
];

