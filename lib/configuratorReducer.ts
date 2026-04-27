import {
  ConfigState,
  ProductType,
  Step,
  DepthOption,
  FrameColor,
  PlacedComponent,
  PRODUCTS,
} from "@/components/types/configurator";
import { COMPONENT_DEFS } from "@/components/types/productData";
import { generateId, canPlaceComponent } from "./configuratorUtils";

export type ConfigAction =
  | { type: "SET_PRODUCT_TYPE"; payload: ProductType }
  | { type: "SET_STEP"; payload: Step }
  | { type: "SET_NUM_BAYS"; payload: number }
  | { type: "SET_DEPTH"; payload: DepthOption }
  | { type: "SET_FRAME_COLOR"; payload: FrameColor }
  | { type: "PLACE_COMPONENT"; payload: Omit<PlacedComponent, "id"> }
  | { type: "REMOVE_COMPONENT"; payload: string }
  | { type: "UPDATE_COMPONENT_COLOR"; payload: { id: string; colorId: string } }
  | { type: "CLEAR_ALL_COMPONENTS" };

export const initialConfig: ConfigState = {
  productType: "freestanding",
  step: "structure",
  numBays: 2,
  depth: 36,
  frameColor: "greyAnthracite",
  placedComponents: [],
};

export function configuratorReducer(
  state: ConfigState,
  action: ConfigAction
): ConfigState {
  switch (action.type) {
    case "SET_PRODUCT_TYPE": {
      const newProduct = PRODUCTS[action.payload];
      const maxBays = newProduct.maxBays;
      const numBays = Math.min(state.numBays, maxBays);
      // Remove components incompatible with new product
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
        depth: newProduct.depth,
        placedComponents: placed,
      };
    }

    case "SET_STEP":
      return { ...state, step: action.payload };

    case "SET_NUM_BAYS": {
      const product = PRODUCTS[state.productType];
      const numBays = Math.max(1, Math.min(action.payload, product.maxBays));
      // Remove components in deleted bays
      const placed = state.placedComponents.filter(
        (comp) => comp.bayIndex < numBays
      );
      return { ...state, numBays, placedComponents: placed };
    }

    case "SET_DEPTH": {
      const newDepth = action.payload;
      // Remove depth-36-only components when switching to 24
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
      const { category, bayIndex, slotIndex, colorId } = action.payload;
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

    case "CLEAR_ALL_COMPONENTS":
      return { ...state, placedComponents: [] };

    default:
      return state;
  }
}
