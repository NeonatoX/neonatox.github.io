/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  // El tema se controla con `data-theme` en <html>, no con la media query:
  // el usuario puede forzar claro u oscuro y se recuerda en localStorage.
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Marca (solo hero y logo). No cambia entre temas.
        neon: {
          cyan: '#00f5ff',
          purple: '#b967ff',
        },
        // Tokens semánticos. Los canales viven en src/styles/global.css como
        // variables CSS para que un tema pueda cambiarlos sin tocar clases.
        canvas: 'rgb(var(--c-canvas) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        body: 'rgb(var(--c-body) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        accent: {
          DEFAULT: 'rgb(var(--c-accent) / <alpha-value>)',
          strong: 'rgb(var(--c-accent-strong) / <alpha-value>)',
          soft: 'rgb(var(--c-accent-soft) / <alpha-value>)',
          ink: 'rgb(var(--c-accent-ink) / <alpha-value>)',
        },
      },
      maxWidth: {
        shell: '70rem',
        content: '64rem',
        prose: '68ch',
      },
      borderRadius: {
        card: '0.75rem',
      },
      spacing: {
        18: '4.5rem',
      },
    },
  },
  plugins: [],
};
