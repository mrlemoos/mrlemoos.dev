import { readFileSync, statSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const page = readFileSync(new URL('../pages/termi.astro', import.meta.url), 'utf8');
describe('Termi product page', () => {
  it('links the official Product Hunt badge to the Termi listing', () => {
    expect(page).toMatch(/<a\b[^>]*href="https:\/\/www\.producthunt\.com\/products\/termi-3\/"[^>]*>\s*<img\b[^>]*src="https:\/\/api\.producthunt\.com\/widgets\/embed-image\/v1\/featured\.svg\?post_id=1350659&amp;theme=light"[^>]*alt="[^"]+Product Hunt[^"]*"[^>]*\/?>\s*<\/a>/);
  });
  it('markets the native session and command controls without overstating approval support', () => {
    expect(page).toContain('Liquid Glass');
    expect(page).toContain('Claude Code and Codex');
    expect(page).toContain('Other requests open in Termi');
    expect(page).toContain('Apple Music and Spotify');
    expect(page).toContain('caffeinate');
    expect(page).toContain('screen captures');
  });
  it('delivers real capture and video assets with the requested Obsidian UI components', () => {
    expect(page).toContain('DiscoverButton');
    expect(page).toContain('SplitShowcase');
    for (const asset of ['agent-panel.png', 'agent-permissions.mp4', 'terminal-glass.webp']) {
      expect(statSync(new URL(`../../public/termi/${asset}`, import.meta.url)).size).toBeGreaterThan(1000);
    }
  });
  it('provides complete installation instructions and a direct release archive', () => {
    expect(page).toContain('releases/latest/download/Termi.zip');
    expect(page).toContain('brew tap mrlemoos/termi');
    expect(page).toContain('brew install --cask termi');
    expect(page).not.toContain('xattr -dr');
  });
});
