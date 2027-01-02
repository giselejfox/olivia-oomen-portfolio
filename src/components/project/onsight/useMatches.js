import { useEffect, useRef, useState } from 'react';

// Shared by the harness research and the competitive audit: tapping a word highlights
// its products, and tapping a product highlights its words.
export default function useMatches(matches) {
  const [open, setOpen] = useState(null);
  const rowRef = useRef(null);

  // On phones the row scrolls sideways, so bring the first match for a word into view
  useEffect(() => {
    const row = rowRef.current;
    if (!matches[open] || !row || row.scrollWidth <= row.clientWidth + 1) return;
    const item = row.querySelector(`[data-product="${matches[open][0]}"]`);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollTo({
      left: item.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft),
      behavior: still ? 'auto' : 'smooth',
    });
  }, [open, matches]);

  return {
    rowRef,
    toggle: (id) => setOpen((current) => (current === id ? null : id)),
    isOpen: (id) => open === id,
    wordOn: (word) => open === word || matches[word].includes(open),
    productOpacity: (id) => (!open || open === id || matches[open]?.includes(id) ? 1 : 0.2),
  };
}
