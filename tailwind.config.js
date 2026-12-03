/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--canvas)',
        surface: 'var(--surface)',
        'surface-2': 'var(--surface-2)',
        elevated: 'var(--elevated)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        accent: 'var(--accent)',
        'accent-dark': 'var(--accent-dark)',
        'accent-soft': 'var(--accent-soft)',
        'accent-contrast': 'var(--accent-contrast)',
        'accent-btn': 'var(--accent-btn)',
        'accent-btn-hover': 'var(--accent-btn-hover)',
        success: 'var(--success)',
        gold: 'var(--gold)',
      },
      fontFamily: {
        sans: ['"Segoe UI Variable Text"', '"Segoe UI"', 'system-ui', 'sans-serif'],
        display: ['"Segoe UI Variable Display"', '"Segoe UI"', 'system-ui', 'sans-serif'],
        editorial: ['"Iowan Old Style"', '"Palatino Linotype"', '"Book Antiqua"', 'Georgia', 'serif'],
        mono: ['"Cascadia Code"', '"Cascadia Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        squircle: '26%',
      },
      boxShadow: {
        card: '0 1px 2px rgba(23, 19, 20, 0.04), 0 12px 32px -24px rgba(23, 19, 20, 0.35)',
        lift: '0 2px 4px rgba(23, 19, 20, 0.05), 0 24px 48px -28px rgba(23, 19, 20, 0.45)',
        button: '0 1px 0 rgba(255, 255, 255, 0.14) inset, 0 1px 2px rgba(23, 19, 20, 0.22)',
        pop: '0 18px 60px -20px rgba(23, 19, 20, 0.4)',
      },
      maxWidth: {
        shell: '1440px',
        prose: '68ch',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fade: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        rise: 'rise 520ms cubic-bezier(0.22, 1, 0.36, 1) both',
        fade: 'fade 250ms ease-out both',
        'scale-in': 'scale-in 220ms cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
