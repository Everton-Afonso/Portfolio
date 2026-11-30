import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '2rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '80rem',
      },
    },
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
        // Fluid display scale: tight tracking and leading, medium weight.
        'display-2xl': [
          'clamp(2.75rem, 7.2vw, 7rem)',
          { lineHeight: '0.96', letterSpacing: '-0.045em' },
        ],
        'display-xl': [
          'clamp(2.25rem, 5vw, 4.5rem)',
          { lineHeight: '1', letterSpacing: '-0.04em' },
        ],
        'display-lg': [
          'clamp(1.875rem, 3.4vw, 3rem)',
          { lineHeight: '1.05', letterSpacing: '-0.035em' },
        ],
        'display-md': [
          'clamp(1.5rem, 2.2vw, 2rem)',
          { lineHeight: '1.12', letterSpacing: '-0.025em' },
        ],
        wordmark: [
          'clamp(3rem, 13.2vw, 12.5rem)',
          { lineHeight: '0.82', letterSpacing: '-0.06em' },
        ],
      },
      letterSpacing: {
        label: '0.14em',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 0.25rem)',
        sm: 'calc(var(--radius) - 0.5rem)',
      },
      boxShadow: {
        card: '0 1px 1px rgb(20 16 12 / 0.03), 0 8px 24px -12px rgb(20 16 12 / 0.12)',
        'card-hover': '0 1px 2px rgb(20 16 12 / 0.04), 0 24px 48px -24px rgb(20 16 12 / 0.22)',
        soft: '0 1px 2px rgb(20 16 12 / 0.05)',
      },
      transitionTimingFunction: {
        // Emil Kowalski's strong curves — the built-in CSS easings are too weak.
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
        drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
      transitionDuration: {
        160: '160ms',
        250: '250ms',
      },
      keyframes: {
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
        'overlay-in': 'overlay-in 400ms cubic-bezier(0.32, 0.72, 0, 1) both',
        'overlay-out': 'overlay-out 250ms cubic-bezier(0.32, 0.72, 0, 1) both',
        'sheet-in': 'sheet-in 450ms cubic-bezier(0.32, 0.72, 0, 1) both',
        'sheet-out': 'sheet-out 280ms cubic-bezier(0.32, 0.72, 0, 1) both',
      },
    },
  },
  plugins: [],
} satisfies Config
