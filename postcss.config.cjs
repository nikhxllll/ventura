module.exports = {
  plugins: {
    // Tailwind's PostCSS plugin moved to a separate package (@tailwindcss/postcss)
    // Use that plugin name so PostCSS picks up the correct package.
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
};
