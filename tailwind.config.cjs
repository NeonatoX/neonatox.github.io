/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Marca (solo hero y logo).
        neon: {
          cyan: '#00f5ff',
          purple: '#b967ff',
        },
        // Tokens semánticos del sitio.
        ink: '#111827',
        body: '#374151',
        muted: '#6b7280',
        line: '#e5e7eb',
        surface: '#f9fafb',
        accent: {
          DEFAULT: '#0e7490',
          strong: '#155e75',
          soft: '#ecfeff',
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
