'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';

import {
  accessories,
  chairs,
  desks,
  LAYER_ORDER,
  SCENE,
  type Item,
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

function Layer({
  item,
  showShadowGuides,
  animated,
}: {
  item: Item;
  showShadowGuides: boolean;
  animated: boolean;
}) {
  return (
    <motion.div className="absolute inset-0" {...(animated ? fade : {})}>
      {item.shadows?.map((shadow, index) => (
        <div
          key={`${item.id}-shadow-${index}`}
          className="absolute"
          style={{
            left: `${shadow.x}%`,
            top: `${shadow.y}%`,
            width: `${shadow.w}%`,
            height: `${shadow.h}%`,
          }}
        >
          <div
            className="absolute inset-0 rounded-[50%]"
            style={{
              background: `radial-gradient(closest-side, rgba(40,25,10,${shadow.opacity}), rgba(40,25,10,${shadow.opacity * 0.5}) 55%, transparent)`,
              filter: 'blur(3px)',
            }}
          />
          {showShadowGuides && (
            <div
              aria-hidden
              className="absolute inset-0 rounded-[50%] border border-red-500"
            />
          )}
        </div>
      ))}
      <Image
        src={item.image}
        alt={item.name}
        fill
        sizes={SIZES}
        loading="eager"
        className="object-cover"
        style={{
          filter: 'var(--preview-item-filter) var(--preview-item-shadow)',
        }}
      />
    </motion.div>
  );
}

type Props = {
  state: WorkspaceState;
  /** Static copy (e.g. in the summary): no fades, no dev shortcuts. */
  readOnly?: boolean;
};

export function WorkspacePreview({ state, readOnly = false }: Props) {
  const [showShadowGuides, setShowShadowGuides] = useState(false);
  const desk = desks.find((d) => d.id === state.deskId) ?? desks[0];
  const chair = chairs.find((c) => c.id === state.chairId) ?? chairs[0];
  const showGuides =
    process.env.NODE_ENV !== 'production' && !readOnly && showShadowGuides;

  useEffect(() => {
    if (process.env.NODE_ENV === 'production' || readOnly) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName));

      if (
        event.key.toLowerCase() !== 'd' ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        isTyping
      ) {
        return;
      }

      setShowShadowGuides((visible) => !visible);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [readOnly]);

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

        if (readOnly) {
          return (
            item && (
              <Layer
                key={layer}
                item={item}
                showShadowGuides={false}
                animated={false}
              />
            )
          );
        }

        // Keyed by item id: swapping the desk/chair mounts the new layer
        // while the old one fades out, which gives a cross-fade. Toggling
        // an accessory simply mounts/unmounts it. initial={false} skips
        // the fade on first render.
        return (
          <AnimatePresence key={layer} initial={false}>
            {item && (
              <Layer
                key={item.id}
                item={item}
                showShadowGuides={showGuides}
                animated
              />
            )}
          </AnimatePresence>
        );
      })}
    </div>
  );
}
