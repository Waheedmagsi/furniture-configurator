import { ComponentDef, ComponentColorOption } from "./configurator";

// ── Shared Color Palettes ──

const STEEL_COLORS_6: ComponentColorOption[] = [
  { id: "white", label: "White", hex: "#F0EDE5", material: "steel" },
  { id: "greyAnthracite", label: "Grey Anthracite", hex: "#4A4A4A", material: "steel" },
  { id: "black", label: "Black", hex: "#2A2A2A", material: "steel" },
  { id: "orange", label: "Orange", hex: "#E8671A", material: "steel" },
  { id: "ochre", label: "Ochre", hex: "#C9A84C", material: "steel" },
  { id: "green", label: "Green", hex: "#7A8C5E", material: "steel" },
];

const WOOD_COLORS_3: ComponentColorOption[] = [
  { id: "woodOak", label: "Wood Oak", hex: "#C4A46C", material: "wood" },
  { id: "woodCedar", label: "Wood Cedar", hex: "#A0522D", material: "wood" },
  { id: "woodWalnut", label: "Wood Walnut", hex: "#5C4033", material: "wood" },
];

// ── Component Definitions (prices in EUR, converted from GBP × ~1.16) ──

// Reference codes follow the live-site convention `cc.ww.dd.cl` (category.width.depth.color).
// Where exact codes are unknown, a structured placeholder is used. TODO: replace with verified codes.
export const COMPONENT_DEFS: Record<string, ComponentDef> = {
  shelf: {
    id: "shelf",
    category: "shelf",
    label: "Shelf",
    labelEs: "Estante",
    reference: "10.00.20.15", // TODO: confirm vs live site
    colors: [...STEEL_COLORS_6, ...WOOD_COLORS_3],
    width: 90,
    depth: 36,
    height: 1.5,
    priceEur: 185,
    priceByColor: {
      woodOak: 316,
      woodCedar: 323,
      woodWalnut: 334,
    },
    tiraLedSupported: true,
    packageSize: 2,
    slotHeight: 1,
  },
  cabinet: {
    id: "cabinet",
    category: "cabinet",
    label: "Cabinet",
    labelEs: "Armario",
    reference: "20.00.20.15", // TODO: confirm vs live site
    colors: [
      ...STEEL_COLORS_6,
      { id: "walnutWhite", label: "Walnut White", hex: "#E8DDD0", material: "wood" },
      { id: "walnutAnthracite", label: "Walnut Anthracite", hex: "#6B5D50", material: "wood" },
      { id: "walnutBlack", label: "Walnut Black", hex: "#3D3028", material: "wood" },
      { id: "oakWhite", label: "Oak White", hex: "#E0D5C0", material: "wood" },
      { id: "oakAnthracite", label: "Oak Anthracite", hex: "#8A7B68", material: "wood" },
      { id: "oakBlack", label: "Oak Black", hex: "#4A3F30", material: "wood" },
    ],
    width: 90,
    depth: 36,
    height: 37.5,
    priceEur: 480,
    priceByColor: {
      walnutWhite: 615,
      walnutAnthracite: 615,
      walnutBlack: 615,
      oakWhite: 598,
      oakAnthracite: 598,
      oakBlack: 598,
    },
    requiresDepth36: true,
    tiraLedSupported: true,
    slotHeight: 2,
  },
  drawer: {
    id: "drawer",
    category: "drawer",
    label: "Drawer",
    labelEs: "Cajón",
    reference: "30.00.20.15",
    colors: [...STEEL_COLORS_6],
    width: 90,
    depth: 36,
    height: 12,
    priceEur: 381,
    requiresDepth36: true,
    requiresWallFix: true,
    slotHeight: 1,
  },
  table: {
    id: "table",
    category: "table",
    label: "Table",
    labelEs: "Mesa",
    reference: "40.00.20.15",
    colors: [
      { id: "white", label: "White", hex: "#F0EDE5", material: "steel" },
      { id: "greyAnthracite", label: "Grey Anthracite", hex: "#4A4A4A", material: "steel" },
      { id: "black", label: "Black", hex: "#2A2A2A", material: "steel" },
    ],
    width: 90,
    depth: 55,
    height: 2,
    priceEur: 338,
    requiresDepth36: true,
    slotHeight: 1,
  },
  tabletop: {
    id: "tabletop",
    category: "tabletop",
    label: "Table Top",
    labelEs: "Sobremesa",
    reference: "50.00.20.15",
    colors: [
      { id: "white", label: "White", hex: "#F0EDE5", material: "steel" },
      { id: "grey", label: "Grey", hex: "#8A8078", material: "steel" },
      { id: "black", label: "Black", hex: "#2A2A2A", material: "steel" },
      { id: "oak", label: "Oak", hex: "#C4A46C", material: "wood" },
      { id: "walnut", label: "Walnut", hex: "#5C4033", material: "wood" },
    ],
    width: 90,
    depth: 55,
    height: 2,
    priceEur: 338,
    priceByColor: {
      oak: 350,
      walnut: 350,
    },
    requiresDepth36: true,
    slotHeight: 1,
  },
  gridshelf: {
    id: "gridshelf",
    category: "gridshelf",
    label: "Gridshelf",
    labelEs: "Estante reja",
    reference: "60.00.20.15",
    colors: [
      { id: "chromed", label: "Chromed", hex: "#C0C0C0", material: "steel" },
      { id: "white", label: "White", hex: "#F0EDE5", material: "steel" },
      { id: "greyAnthracite", label: "Grey Anthracite", hex: "#4A4A4A", material: "steel" },
      { id: "black", label: "Black", hex: "#2A2A2A", material: "steel" },
    ],
    width: 90,
    depth: 27,
    height: 1,
    priceEur: 103,
    priceByColor: {
      chromed: 115,
    },
    packageSize: 2,
    slotHeight: 1,
  },
  panel: {
    id: "panel",
    category: "panel",
    label: "Panel",
    labelEs: "Panel",
    reference: "70.00.20.15",
    colors: [
      { id: "woodOak", label: "Wood Oak", hex: "#C4A46C", material: "wood" },
      { id: "woodWalnut", label: "Wood Walnut", hex: "#5C4033", material: "wood" },
      { id: "mirrorOak", label: "Mirror Wood Oak", hex: "#C4A46C", material: "wood" },
      { id: "mirrorWalnut", label: "Mirror Wood Walnut", hex: "#5C4033", material: "wood" },
    ],
    width: 90,
    depth: 1.5,
    height: 0,
    priceEur: 200,
    slotHeight: 0,
  },
  sloppingShelf: {
    id: "sloppingShelf",
    category: "sloppingShelf",
    label: "Slopping Shelf",
    labelEs: "Estante inclinado",
    reference: "11.00.20.15",
    colors: [...STEEL_COLORS_6],
    width: 90,
    depth: 36,
    height: 12,
    priceEur: 245,
    requiresDepth36: true,
    slotHeight: 1,
  },
  tableShelf: {
    id: "tableShelf",
    category: "tableShelf",
    label: "Table Shelf",
    labelEs: "Estante Mesa",
    reference: "12.00.20.15",
    colors: [
      { id: "white", label: "White", hex: "#F0EDE5", material: "steel" },
      { id: "greyAnthracite", label: "Grey Anthracite", hex: "#4A4A4A", material: "steel" },
      { id: "black", label: "Black", hex: "#2A2A2A", material: "steel" },
      { id: "oak", label: "Oak", hex: "#C4A46C", material: "wood" },
      { id: "walnut", label: "Walnut", hex: "#5C4033", material: "wood" },
    ],
    width: 90,
    depth: 55,
    height: 2,
    priceEur: 295,
    requiresDepth36: true,
    slotHeight: 1,
  },
  clothesHangerBar: {
    id: "clothesHangerBar",
    category: "clothesHangerBar",
    label: "Clothes Hanger Bar",
    labelEs: "Barra perchero",
    reference: "13.00.20.15",
    colors: [
      { id: "chromed", label: "Chromed", hex: "#C0C0C0", material: "steel" },
      { id: "white", label: "White", hex: "#F0EDE5", material: "steel" },
      { id: "greyAnthracite", label: "Grey Anthracite", hex: "#4A4A4A", material: "steel" },
      { id: "black", label: "Black", hex: "#2A2A2A", material: "steel" },
    ],
    width: 90,
    depth: 36,
    height: 3,
    priceEur: 78,
    requiresDepth36: true,
    slotHeight: 1,
  },
};

export const COMPONENT_CATEGORIES = [
  "shelf",
  "cabinet",
  "drawer",
  "table",
  "tabletop",
  "gridshelf",
  "panel",
  "sloppingShelf",
  "tableShelf",
  "clothesHangerBar",
] as const;

export function getComponentPrice(def: ComponentDef, colorId: string): number {
  return def.priceByColor?.[colorId] ?? def.priceEur;
}

// Frame pricing (EUR)
export const FRAME_PRICE = 60;
export const BAY_STRUCTURE_PRICE = 179;
export const TIRA_LED_PRICE = 30;
