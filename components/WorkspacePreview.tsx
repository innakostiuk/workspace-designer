'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';

import {
  accessories,
  chairs,
  desks,
  LAYER_ORDER,
  SCENE,
  type LayerName,
} from '@/data/products';
import type { WorkspaceState } from '@/lib/useWorkspace';

// The preview is ~60% of the viewport on desktop, full width on mobile.
const SIZES = '(min-width: 768px) 60vw, 100vw';

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.2 },
};

/** One full-canvas transparent layer, stacked at inset-0. */
function Layer({ src, alt }: { src: string; alt: string }) {
  return (
    <motion.div className="absolute inset-0" {...fade}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={SIZES}
        loading="eager"
        className="object-cover"
      />
    </motion.div>
  );
}

export function WorkspacePreview({ state }: { state: WorkspaceState }) {
  const desk = desks.find((d) => d.id === state.deskId) ?? desks[0];
  const chair = chairs.find((c) => c.id === state.chairId) ?? chairs[0];

  // Which item (if any) fills a given layer right now.
  const itemFor = (layer: Exclude<LayerName, 'background'>) => {
    if (layer === 'desk') return desk;
    if (layer === 'chair') return chair;
    return accessories.find(
      (a) => a.id === layer && state.accessoryIds.includes(a.id),
    );
  };

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl bg-line shadow-md"
      style={{ aspectRatio: `${SCENE.width} / ${SCENE.height}` }}
    >
      {LAYER_ORDER.map((layer) => {
        if (layer === 'background') {
          return (
            <Image
              key={layer}
              src={SCENE.background}
              alt="Sunlit room with a window and a jute rug"
              fill
              sizes={SIZES}
              preload
              className="object-cover"
            />
          );
        }

        const item = itemFor(layer);

        // Keyed by item id: swapping the desk/chair mounts the new layer
        // while the old one fades out, which gives a cross-fade. Toggling
        // an accessory simply mounts/unmounts it. initial={false} skips
        // the fade on first render.
        return (
          <AnimatePresence key={layer} initial={false}>
            {item && <Layer key={item.id} src={item.image} alt={item.name} />}
          </AnimatePresence>
        );
      })}
    </div>
  );
}
