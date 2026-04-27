import {
  PlacedComponent,
  ShoppingListItem,
  ProductDef,
  ComponentDef,
} from "@/components/types/configurator";
import {
  COMPONENT_DEFS,
  getComponentPrice,
  FRAME_PRICE,
  BAY_STRUCTURE_PRICE,
  TIRA_LED_PRICE,
} from "@/components/types/productData";

export function generateId(): string {
  return crypto.randomUUID();
}

export function countTiraLed(placed: PlacedComponent[]): number {
  return placed.filter((c) => c.tiraLed).length;
}

export function computeShoppingList(
  placed: PlacedComponent[]
): ShoppingListItem[] {
  const items: ShoppingListItem[] = [];

  // Aggregate placed components by category + color
  const groups = new Map<string, { count: number; comp: PlacedComponent }>();
  for (const comp of placed) {
    const key = `${comp.category}:${comp.colorId}`;
    const existing = groups.get(key);
    if (existing) {
      existing.count++;
    } else {
      groups.set(key, { count: 1, comp });
    }
  }

  groups.forEach(({ count, comp }) => {
    const def = COMPONENT_DEFS[comp.category];
    if (!def) return;
    const colorOpt = def.colors.find((c) => c.id === comp.colorId);
    const unitPrice = getComponentPrice(def, comp.colorId);
    items.push({
      category: comp.category,
      label: def.label,
      colorId: comp.colorId,
      colorLabel: colorOpt?.label ?? comp.colorId,
      quantity: count,
      unitPrice,
      totalPrice: unitPrice * count,
    });
  });

  const tiraLedQty = countTiraLed(placed);
  if (tiraLedQty > 0) {
    items.push({
      category: "shelf",
      label: "Tira LED",
      colorId: "tiraLed",
      colorLabel: "Add-on",
      quantity: tiraLedQty,
      unitPrice: TIRA_LED_PRICE,
      totalPrice: TIRA_LED_PRICE * tiraLedQty,
    });
  }

  return items;
}

export function computeStructurePrice(numBays: number): number {
  return numBays * BAY_STRUCTURE_PRICE + (numBays + 1) * FRAME_PRICE;
}

export function computeTotal(
  list: ShoppingListItem[],
  numBays: number
): { structure: number; elements: number; subtotal: number; vat: number; total: number } {
  const structure = computeStructurePrice(numBays);
  const elements = list.reduce((sum, item) => sum + item.totalPrice, 0);
  const subtotal = structure + elements;
  const vat = Math.round(subtotal * 0.21);
  return { structure, elements, subtotal, vat, total: subtotal + vat };
}

export function getAvailableSlots(
  bayIndex: number,
  product: ProductDef,
  placed: PlacedComponent[],
  slotHeight: number
): number[] {
  const occupied = new Set<number>();
  for (const comp of placed) {
    if (comp.bayIndex !== bayIndex) continue;
    const def = COMPONENT_DEFS[comp.category];
    if (!def) continue;
    for (let s = 0; s < def.slotHeight; s++) {
      occupied.add(comp.slotIndex + s);
    }
  }

  const slots: number[] = [];
  for (let i = 0; i < product.rungCount; i++) {
    // Check if all slots needed for this component height are free
    let fits = true;
    for (let s = 0; s < slotHeight; s++) {
      if (i + s >= product.rungCount || occupied.has(i + s)) {
        fits = false;
        break;
      }
    }
    if (fits) slots.push(i);
  }
  return slots;
}

export function canPlaceComponent(
  def: ComponentDef,
  bayIndex: number,
  slotIndex: number,
  placed: PlacedComponent[],
  product: ProductDef
): boolean {
  // Check depth compatibility
  if (def.requiresDepth36 && product.depth < 36) return false;
  // Check wall fix requirement
  if (def.requiresWallFix && !product.requiresWallFix) return false;
  // Check slot bounds
  if (slotIndex < 0 || slotIndex + def.slotHeight > product.rungCount) return false;
  // Check bay bounds
  if (bayIndex < 0) return false;

  // Check collision with existing components
  const needed = new Set<number>();
  for (let s = 0; s < def.slotHeight; s++) {
    needed.add(slotIndex + s);
  }

  for (const comp of placed) {
    if (comp.bayIndex !== bayIndex) continue;
    const existingDef = COMPONENT_DEFS[comp.category];
    if (!existingDef) continue;
    for (let s = 0; s < existingDef.slotHeight; s++) {
      if (needed.has(comp.slotIndex + s)) return false;
    }
  }

  return true;
}

export function getComponentsInBay(
  bayIndex: number,
  placed: PlacedComponent[]
): PlacedComponent[] {
  return placed.filter((c) => c.bayIndex === bayIndex);
}
