// Adapted from Obsidian UI's Split Showcase: https://www.obsidianui.dev/docs/split-showcase
// Preserves the spring split, active card treatment and dotted divider. MIT: ./LICENSE.
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './split-showcase.css';

type Appearance = { title: string; tag: string; description: string; src: string; alt: string; width: number; height: number };
export function SplitShowcase({ items }: { items: [Appearance, Appearance] }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const activeIndex = hoveredIndex ?? focusedIndex;
  return <div className="split-showcase" data-active={activeIndex !== null}>
    {items.map((item, index) => <motion.a key={item.title} href={item.src}
      className="split-showcase__card" aria-label={`View ${item.title} screenshot at full size`}
      data-active={activeIndex === index}
      animate={reduceMotion ? { x: 0, scale: 1 } : { x: activeIndex === index ? (index === 0 ? -12 : 12) : 0, scale: activeIndex === index ? .98 : 1 }}
      transition={{ type: 'spring', stiffness: 350, damping: 24 }}
      onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)}
      onFocus={() => setFocusedIndex(index)} onBlur={() => setFocusedIndex(null)}>
      <div className="split-showcase__heading"><h3>{item.title}</h3><span>{item.tag} ↗</span></div>
      <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
      <p>{item.description}</p>
    </motion.a>)}
    <span className="split-showcase__divider" aria-hidden="true" />
  </div>;
}
