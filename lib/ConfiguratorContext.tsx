"use client";

import {
  createContext,
  useContext,
  useReducer,
  useMemo,
  useState,
  ReactNode,
  Dispatch,
} from "react";
import {
  ConfigState,
  ProductDef,
  ShoppingListItem,
  PRODUCTS,
  ComponentDef,
} from "@/components/types/configurator";
import {
  configuratorReducer,
  ConfigAction,
  initialConfig,
} from "./configuratorReducer";
import { computeShoppingList, computeTotal } from "./configuratorUtils";

interface PlacementMode {
  def: ComponentDef;
  colorId: string;
}

interface ConfiguratorContextValue {
  state: ConfigState;
  dispatch: Dispatch<ConfigAction>;
  product: ProductDef;
  shoppingList: ShoppingListItem[];
  pricing: {
    structure: number;
    elements: number;
    subtotal: number;
    vat: number;
    total: number;
  };
  // Placement mode
  placementMode: PlacementMode | null;
  setPlacementMode: (mode: PlacementMode | null) => void;
  // Selected placed component
  selectedComponentId: string | null;
  setSelectedComponentId: (id: string | null) => void;
}

const ConfiguratorContext = createContext<ConfiguratorContextValue | null>(null);

export function ConfiguratorProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(configuratorReducer, initialConfig);
  const [placementMode, setPlacementMode] = useState<PlacementMode | null>(
    null
  );
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(
    null
  );

  const product = PRODUCTS[state.productType];

  const shoppingList = useMemo(
    () => computeShoppingList(state.placedComponents),
    [state.placedComponents]
  );

  const pricing = useMemo(
    () => computeTotal(shoppingList, state.numBays),
    [shoppingList, state.numBays]
  );

  const value = useMemo(
    () => ({
      state,
      dispatch,
      product,
      shoppingList,
      pricing,
      placementMode,
      setPlacementMode,
      selectedComponentId,
      setSelectedComponentId,
    }),
    [state, product, shoppingList, pricing, placementMode, selectedComponentId]
  );

  return (
    <ConfiguratorContext.Provider value={value}>
      {children}
    </ConfiguratorContext.Provider>
  );
}

export function useConfigurator(): ConfiguratorContextValue {
  const ctx = useContext(ConfiguratorContext);
  if (!ctx) throw new Error("useConfigurator must be used within ConfiguratorProvider");
  return ctx;
}
