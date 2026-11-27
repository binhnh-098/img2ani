import type { Motion } from '../engine/motion';
import type { Background, FontId, FxId } from './project.svelte';

export interface Preset {
  id: string;
  label: string;
  effects: FxId[];
  font: FontId;
  motion: Motion;
  background: Background | null;
}

export const PRESETS: Preset[] = [
  {
    id: 'wedding',
    label: 'Tiệc cưới',
    effects: ['sparkle', 'bokeh', 'petal', 'sweep', 'glow', 'vignette', 'fade'],
    font: 'Great Vibes',
    motion: 'auto',
    background: null,
  },
  {
    id: 'travel',
    label: 'Du lịch',
    effects: ['sweep', 'vignette', 'fade'],
    font: 'Be Vietnam Pro',
    motion: 'auto',
    background: null,
  },
  {
    id: 'romance',
    label: 'Lãng mạn',
    effects: ['heart', 'bokeh', 'glow', 'vignette', 'fade'],
    font: 'Dancing Script',
    motion: 'in',
    background: null,
  },
  {
    id: 'festival',
    label: 'Lễ hội',
    effects: ['sparkle', 'bokeh', 'sweep', 'fade'],
    font: 'Playfair Display',
    motion: 'auto',
    background: null,
  },
  {
    id: 'winter',
    label: 'Mùa đông',
    effects: ['snow', 'bokeh', 'vignette', 'fade'],
    font: 'Playfair Display',
    motion: 'out',
    background: null,
  },
  {
    id: 'minimal',
    label: 'Tối giản',
    effects: ['fade'],
    font: 'Be Vietnam Pro',
    motion: 'in',
    background: null,
  },
  {
    id: 'invitation',
    label: 'Thiệp mời',
    effects: ['frame', 'petal', 'sparkle', 'leak', 'fade'],
    font: 'Great Vibes',
    motion: 'in',
    background: null,
  },
  {
    id: 'rings',
    label: 'Nhẫn cưới',
    effects: ['rings', 'bokeh', 'sparkle', 'leak', 'glow', 'vignette', 'fade'],
    font: 'Great Vibes',
    motion: 'out',
    background: null,
  },
  {
    id: 'led-stage',
    label: 'Sân khấu LED',
    effects: ['tunnel', 'goldheart', 'bokeh', 'sparkle', 'fade'],
    font: 'Playfair Display',
    motion: 'in',
    background: 'night',
  },
  {
    id: 'firework',
    label: 'Pháo hoa',
    effects: ['firework', 'sparkle', 'vignette', 'fade'],
    font: 'Playfair Display',
    motion: 'none',
    background: 'night',
  },
];
