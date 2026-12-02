// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import ActFilm from './ActFilm.astro';

describe('Act hero film', () => {
  it('offers native playback without JavaScript and chapter navigation', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ActFilm);
    expect(html).toContain('/act/hero-film.mp4');
    expect(html).toContain('/act/hero-poster.webp');
    expect(html).toMatch(/<video[^>]*controls/);
    expect(html).not.toMatch(/<video[^>]*autoplay/);
    for (const chapter of ['Screenplay', 'AI edit review', 'Board', 'Shot list', 'Blocking']) {
      expect(html).toContain(chapter);
    }
    expect(html).toContain('data-film-chapter="0"');
    expect(html).toContain('aria-label="Film chapters"');
  });
});
