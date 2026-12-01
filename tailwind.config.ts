import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  future: {
    // Hover styles only apply on devices that can actually hover, so taps on
    // touch screens never leave elements stuck in a hover state.
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        surface: 'hsl(var(--surface))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          hover: 'hsl(var(--primary-hover))',
          foreground: 'hsl(var(--primary-foreground))',
          soft: 'hsl(var(--primary-soft))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
          text: 'hsl(var(--accent-text))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        success: 'hsl(var(--success))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      fontFamily: {
        sans: ['Geist', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Geist', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        // Fluid display scale — one source of truth for the big type.
        hero: ['clamp(2.75rem, 7vw, 7.25rem)', { lineHeight: '0.92', letterSpacing: '-0.045em' }],
        title: ['clamp(2.25rem, 5vw, 4.5rem)', { lineHeight: '0.98', letterSpacing: '-0.04em' }],
        lead: ['clamp(1.25rem, 2vw, 1.75rem)', { lineHeight: '1.35', letterSpacing: '-0.015em' }],
        label: ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.14em' }],
      },
      transitionTimingFunction: {
        'out-strong': 'var(--ease-out)',
        'in-out-strong': 'var(--ease-in-out)',
        drawer: 'var(--ease-drawer)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 0.25rem)',
        sm: 'calc(var(--radius) - 0.5rem)',
      },
      boxShadow: {
        card: '0 1px 2px rgb(22 20 15 / 0.04), 0 12px 32px -16px rgb(22 20 15 / 0.14)',
        'card-hover': '0 2px 4px rgb(22 20 15 / 0.05), 0 24px 48px -20px rgb(22 20 15 / 0.2)',
        soft: '0 1px 2px rgb(22 20 15 / 0.05)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'overlay-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'overlay-out': {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
        'sheet-in': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'sheet-out': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.8s var(--ease-out) both',
        marquee: 'marquee 48s linear infinite',
        'overlay-in': 'overlay-in 400ms var(--ease-drawer) both',
        'overlay-out': 'overlay-out 300ms var(--ease-drawer) both',
        'sheet-in': 'sheet-in 500ms var(--ease-drawer) both',
        'sheet-out': 'sheet-out 320ms var(--ease-drawer) both',
      },
    },
  },
  plugins: [],
} satisfies Config
