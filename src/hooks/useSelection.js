import {useMemo, useState} from 'react';

/** State kursor + pilihan multi-select untuk daftar project. */
export default function useSelection(items) {
  const [cursor, setCursor] = useState(0);
  const [selected, setSelected] = useState(() => new Set());

  const moveUp = () => setCursor(c => Math.max(0, c - 1));
  const moveDown = () => setCursor(c => Math.min(items.length - 1, c + 1));

  const toggle = () => {
    const item = items[cursor];
    if (!item) return;
    setSelected(prev => {
      const next = new Set(prev);
      next.has(item.modulesPath) ? next.delete(item.modulesPath) : next.add(item.modulesPath);
      return next;
    });
  };

  const toggleAll = () => {
    setSelected(prev =>
      prev.size === items.length ? new Set() : new Set(items.map(it => it.modulesPath)),
    );
  };

  const selectedItems = useMemo(
    () => items.filter(it => selected.has(it.modulesPath)),
    [items, selected],
  );
  const selectedSize = selectedItems.reduce((sum, it) => sum + (it.size ?? 0), 0);

  return {cursor, selected, moveUp, moveDown, toggle, toggleAll, selectedItems, selectedSize};
}
