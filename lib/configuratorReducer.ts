import {
  ConfigState,
  ProductType,
  Step,
  DepthOption,
  FrameColor,
  PlacedComponent,
  PRODUCTS,
  BAY_WIDTH_MIN,
  BAY_WIDTH_MAX,
  bayWidthsFor,
} from "@/components/types/configurator";
import { COMPONENT_DEFS } from "@/components/types/productData";
import { generateId, canPlaceComponent } from "./configuratorUtils";

export type ConfigAction =
  | { type: "SET_PRODUCT_TYPE"; payload: ProductType }
  | { type: "SET_STEP"; payload: Step }
  | { type: "SET_NUM_BAYS"; payload: number }
  | { type: "REMOVE_BAY"; payload: number }
  | { type: "RESIZE_BAY"; payload: { index: number; width: number } }
  | { type: "SET_DEPTH"; payload: DepthOption }
  | { type: "SET_FRAME_COLOR"; payload: FrameColor }
  | { type: "PLACE_COMPONENT"; payload: Omit<PlacedComponent, "id"> }
  | { type: "REMOVE_COMPONENT"; payload: string }
  | { type: "UPDATE_COMPONENT_COLOR"; payload: { id: string; colorId: string } }
  | { type: "TOGGLE_TIRA_LED"; payload: string }
  | { type: "CLEAR_ALL_COMPONENTS" };

export const initialConfig: ConfigState = {
  productType: "freestanding",
  step: "structure",
  numBays: 2,
  bayWidths: bayWidthsFor(PRODUCTS.freestanding, 2),
  depth: 36,
  frameColor: "greyAnthracite",
  placedComponents: [],
};

function clampBayWidth(w: number): number {
  return Math.max(BAY_WIDTH_MIN, Math.min(BAY_WIDTH_MAX, w));
}

function resizeBayWidthsArray(
  current: number[],
  numBays: number,
  defaultWidth: number
): number[] {
  if (current.length === numBays) return current;
  if (current.length > numBays) return current.slice(0, numBays);
  return [...current, ...Array(numBays - current.length).fill(defaultWidth)];
}

export function configuratorReducer(
  state: ConfigState,
  action: ConfigAction
): ConfigState {
  switch (action.type) {
    case "SET_PRODUCT_TYPE": {
      const newProduct = PRODUCTS[action.payload];
      const maxBays = newProduct.maxBays;
      const numBays = Math.min(state.numBays, maxBays);
      const placed = state.placedComponents.filter((comp) => {
        if (comp.bayIndex >= numBays) return false;
        const def = COMPONENT_DEFS[comp.category];
        if (!def) return false;
        if (def.requiresDepth36 && newProduct.depth < 36) return false;
        if (def.requiresWallFix && !newProduct.requiresWallFix) return false;
        if (comp.slotIndex + def.slotHeight > newProduct.rungCount) return false;
        return true;
      });
      return {
        ...state,
        productType: action.payload,
        numBays,
        bayWidths: bayWidthsFor(newProduct, numBays),
        depth: newProduct.depth,
        placedComponents: placed,
      };
    }

    case "SET_STEP":
      return { ...state, step: action.payload };

    case "SET_NUM_BAYS": {
      const product = PRODUCTS[state.productType];
      const numBays = Math.max(1, Math.min(action.payload, product.maxBays));
      const placed = state.placedComponents.filter(
        (comp) => comp.bayIndex < numBays
      );
      return {
        ...state,
        numBays,
        bayWidths: resizeBayWidthsArray(state.bayWidths, numBays, product.bayWidth),
        placedComponents: placed,
      };
    }

    case "REMOVE_BAY": {
      const index = action.payload;
      if (state.numBays <= 1 || index < 0 || index >= state.numBays) return state;
      const numBays = state.numBays - 1;
      const bayWidths = state.bayWidths.filter((_, i) => i !== index);
      const placed = state.placedComponents
        .filter((c) => c.bayIndex !== index)
        .map((c) => (c.bayIndex > index ? { ...c, bayIndex: c.bayIndex - 1 } : c));
      return { ...state, numBays, bayWidths, placedComponents: placed };
    }

    case "RESIZE_BAY": {
      const { index, width } = action.payload;
      if (index < 0 || index >= state.bayWidths.length) return state;
      const next = state.bayWidths.slice();
      next[index] = clampBayWidth(width);
      return { ...state, bayWidths: next };
    }

    case "SET_DEPTH": {
      const newDepth = action.payload;
      const placed =
        newDepth < 36
          ? state.placedComponents.filter((comp) => {
              const def = COMPONENT_DEFS[comp.category];
              return !def?.requiresDepth36;
            })
          : state.placedComponents;
      return { ...state, depth: newDepth, placedComponents: placed };
    }

    case "SET_FRAME_COLOR":
      return { ...state, frameColor: action.payload };

    case "PLACE_COMPONENT": {
      const { category, bayIndex, slotIndex, colorId, tiraLed } = action.payload;
      const def = COMPONENT_DEFS[category];
      const product = PRODUCTS[state.productType];
      if (
        !def ||
        !canPlaceComponent(
          def,
          bayIndex,
          slotIndex,
          state.placedComponents,
          product
        )
      ) {
        return state;
      }
      const newComp: PlacedComponent = {
        id: generateId(),
        category,
        bayIndex,
        slotIndex,
        colorId,
        ...(tiraLed ? { tiraLed: true } : {}),
      };
      return {
        ...state,
        placedComponents: [...state.placedComponents, newComp],
      };
    }

    case "REMOVE_COMPONENT":
      return {
        ...state,
        placedComponents: state.placedComponents.filter(
          (c) => c.id !== action.payload
        ),
      };

    case "UPDATE_COMPONENT_COLOR":
      return {
        ...state,
        placedComponents: state.placedComponents.map((c) =>
          c.id === action.payload.id
            ? { ...c, colorId: action.payload.colorId }
            : c
        ),
      };

    case "TOGGLE_TIRA_LED":
      return {
        ...state,
        placedComponents: state.placedComponents.map((c) => {
          if (c.id !== action.payload) return c;
          const def = COMPONENT_DEFS[c.category];
          if (!def?.tiraLedSupported) return c;
          return { ...c, tiraLed: !c.tiraLed };
        }),
      };

    case "CLEAR_ALL_COMPONENTS":
      return { ...state, placedComponents: [] };

    default:
      return state;
  }
}
