import orange from '../assets/bottles/orange.webp';
import cola from '../assets/bottles/cola.webp';
import lemonup from '../assets/bottles/lemonup.webp';
import creamsoda from '../assets/bottles/creamsoda.webp';
import nesta from '../assets/bottles/nesta.webp';
import orange250 from '../assets/bottles/orange-250.webp';
import orange1500 from '../assets/bottles/orange-1500.webp';
import cola250 from '../assets/bottles/cola-250.webp';
import cola1500 from '../assets/bottles/cola-1500.webp';
import lemonup250 from '../assets/bottles/lemonup-250.webp';
import lemonup1500 from '../assets/bottles/lemonup-1500.webp';
import creamsoda250 from '../assets/bottles/creamsoda-250.webp';
import creamsoda1500 from '../assets/bottles/creamsoda-1500.webp';
import nesta250 from '../assets/bottles/nesta-250.webp';
import nesta1500 from '../assets/bottles/nesta-1500.webp';

export type FloaterKind = 'orange' | 'lemon' | 'ice' | 'drop' | 'berry';

export type FlavourId = 'orange' | 'cola' | 'lemon-up' | 'cream-soda' | 'nesta';

export interface Flavour {
  id: FlavourId;
  /** Printed name on the label, one entry per line */
  name: string[];
  /** The 750ml bottle, used wherever one bottle stands for the flavour */
  bottle: string;
  width: number;
  /** The other two sizes: picture and its width at PACK_HEIGHT */
  small: [src: string, width: number];
  big: [src: string, width: number];
  bg: string;
  splat: string;
  /** Body text colour on `bg` */
  ink: string;
  /** Colour of the giant flavour name */
  title: string;
  cap: string;
  floater: FloaterKind;
}

// The scroll journey, picker and dots all size themselves from this list.
// The words for each flavour live in locales/.
export const FLAVOURS: Flavour[] = [
  {
    id: 'orange',
    name: ['Orange'],
    bottle: orange,
    small: [orange250, 300],
    big: [orange1500, 283],
    width: 330,
    bg: '#FF7A1A',
    splat: '#35207A',
    ink: '#2B1B6B',
    title: '#FFF3D6',
    cap: '#FF9A3D',
    floater: 'orange',
  },
  {
    id: 'cola',
    name: ['Cola'],
    bottle: cola,
    small: [cola250, 293],
    big: [cola1500, 280],
    width: 331,
    bg: '#D81E2C',
    splat: '#4A0710',
    ink: '#FFF3D6',
    title: '#FFF3D6',
    cap: '#FF4B4B',
    floater: 'ice',
  },
  {
    id: 'lemon-up',
    name: ['Lemon', 'Up'],
    bottle: lemonup,
    small: [lemonup250, 306],
    big: [lemonup1500, 278],
    width: 334,
    bg: '#FFD21F',
    splat: '#0E8A43',
    ink: '#0B4526',
    title: '#0B5A2E',
    cap: '#0E8A43',
    floater: 'lemon',
  },
  {
    id: 'cream-soda',
    name: ['Cream', 'Soda'],
    bottle: creamsoda,
    small: [creamsoda250, 301],
    big: [creamsoda1500, 286],
    width: 328,
    bg: '#47268A',
    splat: '#F2DE1D',
    ink: '#FFF3D6',
    title: '#FFF3D6',
    cap: '#7A5CFF',
    floater: 'drop',
  },
  {
    id: 'nesta',
    name: ['Nesta'],
    bottle: nesta,
    small: [nesta250, 303],
    big: [nesta1500, 276],
    width: 325,
    bg: '#A8124E',
    splat: '#35126B',
    ink: '#FFF3D6',
    title: '#FFF3D6',
    cap: '#FF5A5A',
    floater: 'berry',
  },
];

export const BOTTLE_HEIGHT = 1200;
export const PACK_HEIGHT = 1000;
/** Pack sizes every flavour comes in, and how tall each stands next to the 1.5L (worked out from the label widths) */
export const PACK_SCALE = { '250ml': 0.56, '750ml': 0.85, '1.5L': 1 } as const;
export type PackSize = keyof typeof PACK_SCALE;
export const SIZES = Object.keys(PACK_SCALE) as PackSize[];

export const packImage = (f: Flavour, size: string) => {
  if (size === '250ml') return { src: f.small[0], width: f.small[1], height: PACK_HEIGHT };
  if (size === '1.5L') return { src: f.big[0], width: f.big[1], height: PACK_HEIGHT };
  return { src: f.bottle, width: f.width, height: BOTTLE_HEIGHT };
};

export const productName = (f: Flavour) => `Sunstar ${f.name.join(' ')}`;
