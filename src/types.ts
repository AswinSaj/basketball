export interface NavLink {
  id: string;
  label: string;
  href: string;
  active?: boolean;
  hasBorder?: boolean;
}

export interface Metric {
  key: string;
  label: string;
  desc?: string;
  hasDotIcon?: boolean;
}

export interface ProductDetails {
  name: string;
  price: string;
  size: string;
  status: string;
}

export type SceneSlideIndex = 0 | 1 | 2;

export interface ProductDesign {
  id: number;
  name: string;
  leftHalf: string;
  rightHalf: string;
  color: string;
  glowColor: string;
  bgColor: string;
  accentColor: string;
  description: string;
}

export const PRODUCT_DESIGNS: ProductDesign[] = [
  {
    id: 0,
    name: "VERTEX",
    leftHalf: "VER",
    rightHalf: "TEX",
    color: "#34C759", // green
    glowColor: "#00FF66",
    bgColor: "#031c0e",
    accentColor: "rgba(52, 199, 89, 0.4)",
    description: "ELITE COMPOSITE 29.5\" OFFICIAL"
  },
  {
    id: 1,
    name: "VORTEX",
    leftHalf: "VOR",
    rightHalf: "TEX",
    color: "#FF9500", // orange
    glowColor: "#FFBF00",
    bgColor: "#1a0d03",
    accentColor: "rgba(255, 149, 0, 0.4)",
    description: "ENERGY INDUCTION 29.5\" OFFICIAL"
  },
  {
    id: 2,
    name: "PULSAR",
    leftHalf: "PUL",
    rightHalf: "SAR",
    color: "#E000FF", // violet / pink
    glowColor: "#FF2DF8",
    bgColor: "#11021c",
    accentColor: "rgba(224, 0, 255, 0.4)",
    description: "STELLAR PULSE 29.5\" OFFICIAL"
  },
  {
    id: 3,
    name: "ZEPHYR",
    leftHalf: "ZEP",
    rightHalf: "HYR",
    color: "#00D2FF", // bright blue
    glowColor: "#007AFF",
    bgColor: "#02111d",
    accentColor: "rgba(0, 210, 255, 0.4)",
    description: "AERO-FLOW 29.5\" OFFICIAL"
  },
  {
    id: 4,
    name: "VECTOR",
    leftHalf: "VEC",
    rightHalf: "TOR",
    color: "#FF3B30", // red
    glowColor: "#FF1A43",
    bgColor: "#1a0203",
    accentColor: "rgba(255, 59, 48, 0.4)",
    description: "PRECISION LAUNCH 29.5\" OFFICIAL"
  }
];
