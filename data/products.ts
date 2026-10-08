// All prices are in USD per month.

export type SlotName =
  | 'monitorLeft'
  | 'monitorRight'
  | 'lamp'
  | 'keyboard'
  | 'plant';

/** Position inside the preview, in % of the container. */
export type Slot = {
  left: number;
  top: number;
  width: number;
};

export type Desk = {
  id: string;
  name: string;
  price: number;
  color: string;
};

export type Chair = {
  id: string;
  name: string;
  price: number;
  color: string;
};

export type Accessory = {
  id: string;
  name: string;
  price: number;
  slot: SlotName;
};

export const desks: Desk[] = [
  { id: 'oak', name: 'Oak Desk', price: 29, color: '#c8a27a' },
  { id: 'walnut', name: 'Walnut Desk', price: 39, color: '#7a5236' },
  { id: 'white', name: 'White Standing Desk', price: 49, color: '#e5e7eb' },
];

export const chairs: Chair[] = [
  { id: 'basic', name: 'Basic Chair', price: 15, color: '#6b7280' },
  { id: 'ergo', name: 'Ergonomic Chair', price: 25, color: '#1f2937' },
  { id: 'lounge', name: 'Lounge Chair', price: 20, color: '#2f6f5e' },
];

export const accessories: Accessory[] = [
  { id: 'monitor-1', name: 'Monitor 27"', price: 12, slot: 'monitorLeft' },
  { id: 'monitor-2', name: 'Second Monitor', price: 12, slot: 'monitorRight' },
  { id: 'lamp', name: 'Desk Lamp', price: 4, slot: 'lamp' },
  { id: 'keyboard', name: 'Keyboard', price: 5, slot: 'keyboard' },
  { id: 'plant', name: 'Plant', price: 3, slot: 'plant' },
];

// Scene layout in % of the 4:3 preview. All desks share this geometry, so
// the slots below work for every desk. The desk top surface is at top: 55,
// and desktop items are positioned so their bottom edge rests on it.
export const scene = {
  floorTop: 85,
  desk: { left: 15, top: 55, width: 70 },
  chair: { left: 38, top: 62, width: 24 },
};

export const slots: Record<SlotName, Slot> = {
  monitorLeft: { left: 24, top: 37, width: 22 },
  monitorRight: { left: 50, top: 37, width: 22 },
  lamp: { left: 74, top: 34, width: 8 },
  keyboard: { left: 38, top: 51, width: 20 },
  plant: { left: 87, top: 58, width: 10 },
};
