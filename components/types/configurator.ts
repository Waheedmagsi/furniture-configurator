// ── Product & Structure Types ──

export type ProductType = "wall" | "floor" | "freestanding";
export type Step = "structure" | "elements" | "finish";
export type DepthOption = 24 | 36;
export type FrameColor = "chromed" | "white" | "greyAnthracite" | "black";

export type ComponentCategory =
  | "shelf"
  | "cabinet"
  | "drawer"
  | "table"
  | "tabletop"
  | "gridshelf"
  | "panel";

export interface ProductDef {
  id: ProductType;
  label: string;
  subtitle: string;
  description: string;
  height: number;
  bayWidth: number;
  depth: DepthOption;
  frameThickness: number;
  maxBays: number;
  maxSlotsPerBay: number;
  rungCount: number;
  hasFeet: boolean;
  requiresWallFix: boolean;
}

export interface FrameColorOption {
  id: FrameColor;
  label: string;
  hex: string;
  ral?: string;
}

export interface ComponentColorOption {
  id: string;
  label: string;
  hex: string;
  material?: "steel" | "wood";
}

export interface ComponentDef {
  id: string;
  category: ComponentCategory;
  label: string;
  colors: ComponentColorOption[];
  width: number;
  depth: number;
  height: number;
  priceEur: number;
  priceByColor?: Record<string, number>;
  requiresDepth36?: boolean;
  requiresWallFix?: boolean;
  slotHeight: number;
}

export interface PlacedComponent {
  id: string;
  category: ComponentCategory;
  bayIndex: number;
  slotIndex: number;
  colorId: string;
}

export interface ShoppingListItem {
  category: ComponentCategory;
  label: string;
  colorId: string;
  colorLabel: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface ConfigState {
  productType: ProductType;
  step: Step;
  numBays: number;
  depth: DepthOption;
  frameColor: FrameColor;
  placedComponents: PlacedComponent[];
}

// ── Brand Colors ──

export const BRAND_RED = "#D94030";
export const BG_COLOR = "#E5DED4";
export const CANVAS_BG = "#EDEAE4";

// ── Frame Colors (Structure) ──

export const FRAME_COLORS: FrameColorOption[] = [
  { id: "chromed", label: "Chromed", hex: "#C0C0C0" },
  { id: "white", label: "White", hex: "#F0EDE5", ral: "RAL 9002" },
  { id: "greyAnthracite", label: "Grey Anthracite", hex: "#4A4A4A", ral: "RAL 7022" },
  { id: "black", label: "Black", hex: "#2A2A2A", ral: "RAL 9004" },
];

// ── Product Definitions (real dimensions from Mobles 114) ──

export const PRODUCTS: Record<ProductType, ProductDef> = {
  wall: {
    id: "wall",
    label: "Wall System",
    subtitle: "Wall",
    description: "Wall-mounted modular shelving",
    height: 75,
    bayWidth: 90,
    depth: 24,
    frameThickness: 2,
    maxBays: 4,
    maxSlotsPerBay: 3,
    rungCount: 4,
    hasFeet: false,
    requiresWallFix: true,
  },
  floor: {
    id: "floor",
    label: "Floor System",
    subtitle: "Floor",
    description: "Floor-to-wall modular shelving",
    height: 125,
    bayWidth: 90,
    depth: 36,
    frameThickness: 2,
    maxBays: 4,
    maxSlotsPerBay: 5,
    rungCount: 6,
    hasFeet: true,
    requiresWallFix: true,
  },
  freestanding: {
    id: "freestanding",
    label: "Free Standing",
    subtitle: "Free Standing",
    description: "Freestanding modular shelving",
    height: 85.3,
    bayWidth: 90,
    depth: 36,
    frameThickness: 2,
    maxBays: 4,
    maxSlotsPerBay: 3,
    rungCount: 4,
    hasFeet: true,
    requiresWallFix: false,
  },
};

// ── Helpers ──

export function totalWidth(product: ProductDef, numBays: number): number {
  return numBays * product.bayWidth + (numBays + 1) * product.frameThickness;
}

export function getFrameColorHex(frameColor: FrameColor): string {
  return FRAME_COLORS.find((f) => f.id === frameColor)?.hex ?? "#4A4A4A";
}
