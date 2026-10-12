// All prices are in USD per month.
//
// Every item image is a full-canvas transparent layer with the same size as
// the background, with the item already drawn in place. Layers are simply
// stacked on top of each other, so no positioning maths is needed.

export const SCENE = {
  width: 1024,
  height: 1024,
  background: '/scene/background.webp',
};

/** Crop for the card thumbnail: focus point in % of the canvas + zoom. */
export type ThumbFocus = { x: number; y: number; zoom: number };

export type Item = {
  id: string;
  name: string;
  price: number;
  image: string;
  thumb?: ThumbFocus;
};

export type AccessoryId = 'monitor' | 'lamp' | 'plant';

export type Accessory = Item & { id: AccessoryId };

export const desks: Item[] = [
  {
    id: 'desk-black',
    name: 'Black Desk',
    price: 29,
    image: '/scene/desk-black.webp',
    thumb: { x: 63, y: 71, zoom: 1.5 },
  },
  {
    id: 'desk-brown',
    name: 'Brown Desk',
    price: 39,
    image: '/scene/desk-brown.webp',
    thumb: { x: 64, y: 71, zoom: 1.5 },
  },
];

export const chairs: Item[] = [
  {
    id: 'chair-back',
    name: 'Black Chair',
    price: 15,
    image: '/scene/chair-back.webp',
    thumb: { x: 37, y: 69, zoom: 1.6 },
  },
  {
    id: 'chair-brown',
    name: 'Brown Chair',
    price: 25,
    image: '/scene/chair-brown.webp',
    thumb: { x: 32, y: 66, zoom: 1.45 },
  },
];

export const accessories: Accessory[] = [
  {
    id: 'monitor',
    name: 'Monitor',
    price: 12,
    image: '/scene/monitor.webp',
    thumb: { x: 63, y: 44, zoom: 4.5 },
  },
  {
    id: 'lamp',
    name: 'Desk Lamp',
    price: 4,
    image: '/scene/desk-lamp.webp',
    thumb: { x: 81, y: 43, zoom: 4 },
  },
  {
    id: 'plant',
    name: 'Floor Plant',
    price: 3,
    image: '/scene/plant.webp',
    thumb: { x: 93, y: 72.5, zoom: 2.4 },
  },
];

/** Stacking order of the preview layers, bottom to top. */
export const LAYER_ORDER = [
  'background',
  'desk',
  'chair',
  'monitor',
  'lamp',
  'plant',
] as const;

export type LayerName = (typeof LAYER_ORDER)[number];

export function getMonthlyTotal(state: {
  deskId: string;
  chairId: string;
  accessoryIds: string[];
}) {
  const desk = desks.find((d) => d.id === state.deskId);
  const chair = chairs.find((c) => c.id === state.chairId);
  const extras = accessories.filter((a) => state.accessoryIds.includes(a.id));

  return (
    (desk?.price ?? 0) +
    (chair?.price ?? 0) +
    extras.reduce((sum, a) => sum + a.price, 0)
  );
}
