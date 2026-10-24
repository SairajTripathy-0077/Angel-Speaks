export type ServiceCategory = "chakra" | "stars" | "cards";

export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  premium?: boolean;
  icon: ServiceCategory;
  description?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  image: string;
  affiliateUrl?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface BalatroProps {
  spinRotation?: number;
  spinSpeed?: number;
  offset?: [number, number];
  color1?: string;
  color2?: string;
  color3?: string;
  contrast?: number;
  lighting?: number;
  spinAmount?: number;
  pixelFilter?: number;
  spinEase?: number;
  isRotate?: boolean;
  mouseInteraction?: boolean;
}

export interface ScrollRevealProps {
  children: React.ReactNode;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  containerClassName?: string;
  textClassName?: string;
  rotationEnd?: string;
  wordAnimationEnd?: string;
}
