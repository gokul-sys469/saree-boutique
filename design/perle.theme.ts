// The shop's look, as an Astryx theme. After a change: see README, "Change the look".
import {defineTheme} from '@astryxdesign/core/theme';
import {themePalette} from '@astryxdesign/core/palette';

export const colorModes = ['light'];

export const perleTheme = defineTheme({
  name: 'perle',
  palette: themePalette({accent: '#3A2620', neutral: '#8A6F66', success: '#0B6B45', recipe: 'astryx-oklch-v2'}),
  typography: {
    scale: {base: 16, ratio: 1.25},
    body: {family: 'Inter', fallbacks: '"Noto Sans Malayalam", system-ui, sans-serif'},
    heading: {family: 'Anton', fallbacks: '"Noto Sans Malayalam", Impact, sans-serif', weight: '400'},
  },
  radius: {base: 6, multiplier: 1},
  motion: {fast: 175, medium: 340, ratio: 0.75},
  tokens: {
    '--color-background-body': '#F2E1D8',
    '--color-background-surface': '#FBF5F1',
    '--color-background-card': '#FBF5F1',
    '--color-background-popover': '#FBF5F1',
    '--color-background-muted': '#EEDDD3',
    '--color-background-inverted': '#2B1813',
    '--color-text-primary': '#2B1813',
    '--color-text-secondary': '#664C43',
    '--color-border': '#D8BFB3',
    '--color-border-control': '#8A6F66',
    '--color-on-accent': '#FBF1EC',
    '--color-accent-muted': '#F7C9C4',
    '--color-on-error': '#FBF1EC',
    '--color-on-success': '#F6FBF8',
    '--color-on-dark': '#FBF1EC',
    '--shadow-low': '0 2px 8px rgba(96, 52, 38, 0.14)',
    '--shadow-med': '0 7px 9px rgba(96, 52, 38, 0.16)',
    '--shadow-high': '0 30px 80px rgba(70, 35, 25, 0.22), 0 4px 14px rgba(70, 35, 25, 0.08)',
    '--size-element-lg': '48px',
    '--size-element-md': '44px',
  },
  localTokens: {
    '--color-wordmark': '#8A5440',
    '--color-wall-light': '#F6E5D9',
    '--color-wall': '#EED7C9',
    '--color-scrim': 'rgba(58, 38, 32, 0.28)',
    '--color-shade': 'rgba(110, 62, 46, 0.32)',
    '--color-mask': '#2B1813',
    '--color-line-dim': '#6E5247',
    '--color-line-mid': '#93756A',
    '--color-line-edge': '#C6A698',
    '--shadow-lifted': '0 22px 24px rgba(96, 52, 38, 0.26)',
    '--font-family-wordmark': '"Cormorant Garamond", Georgia, serif',
    '--font-family-script': '"Noto Sans Malayalam", sans-serif',
    '--text-section-size': 'clamp(2.75rem, 1.6rem + 4.2vw, 5rem)',
    '--text-section-size-script': 'clamp(2rem, 1.2rem + 3vw, 3.5rem)',
  },
});
