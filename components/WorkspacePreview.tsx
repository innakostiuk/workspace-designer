'use client';

import { AnimatePresence, motion } from 'framer-motion';

import {
  accessories,
  chairs,
  desks,
  scene,
  slots,
  type SlotName,
} from '@/data/products';
import { cn } from '@/lib/cn';
import type { WorkspaceState } from '@/lib/useWorkspace';

// Placeholder-only: slots define left/top/width, the box height comes from
// an aspect ratio so it scales with the container. Replaced by SVGs later.
const placeholderAspect: Record<SlotName, string> = {
  monitorLeft: 'aspect-[16/10]',
  monitorRight: 'aspect-[16/10]',
  lamp: 'aspect-[1/2]',
  keyboard: 'aspect-[6/1]',
  plant: 'aspect-[1/2]',
};

const toPercent = (box: { left: number; top: number; width: number }) => ({
  left: `${box.left}%`,
  top: `${box.top}%`,
  width: `${box.width}%`,
});

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="truncate rounded bg-white/80 px-1 text-[9px] leading-tight
        font-medium text-zinc-800 sm:text-xs"
    >
      {children}
    </span>
  );
}

export function WorkspacePreview({ state }: { state: WorkspaceState }) {
  const desk = desks.find((d) => d.id === state.deskId) ?? desks[0];
  const chair = chairs.find((c) => c.id === state.chairId) ?? chairs[0];
  const selected = accessories.filter((a) => state.accessoryIds.includes(a.id));

  return (
    <div
      className="relative aspect-4/3 w-full overflow-hidden rounded-xl
        bg-zinc-100"
    >
      {/* Floor */}
      <div
        className="absolute inset-x-0 bottom-0 bg-zinc-300"
        style={{ top: `${scene.floorTop}%` }}
      />

      {/* Desk: top surface + two legs down to the floor */}
      <div
        className="absolute flex aspect-70/4 items-center justify-center
          rounded-sm transition-colors duration-300"
        style={{ ...toPercent(scene.desk), backgroundColor: desk.color }}
      >
        <Label>{desk.name}</Label>
      </div>
      {[scene.desk.left + 2, scene.desk.left + scene.desk.width - 4].map(
        (left) => (
          <div
            key={left}
            className="absolute w-[2%] transition-colors duration-300"
            style={{
              left: `${left}%`,
              top: `${scene.desk.top + 4}%`,
              bottom: `${100 - scene.floorTop}%`,
              backgroundColor: desk.color,
            }}
          />
        ),
      )}

      {/* Chair */}
      <div
        className="absolute flex aspect-square items-center justify-center
          rounded-lg transition-colors duration-300"
        style={{ ...toPercent(scene.chair), backgroundColor: chair.color }}
      >
        <Label>{chair.name}</Label>
      </div>

      {/* Accessories, each in its own slot */}
      <AnimatePresence>
        {selected.map((item) => (
          <motion.div
            key={item.id}
            className={cn(
              `absolute flex items-center justify-center rounded-md border-2
              border-dashed border-sky-600 bg-sky-200`,
              placeholderAspect[item.slot],
            )}
            style={toPercent(slots[item.slot])}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <Label>{item.name}</Label>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
