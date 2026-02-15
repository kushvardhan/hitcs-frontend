// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        enterprise: {
          base: '#FFFFFF',
          purple: '#2D1B69', // Deep Corporate Purple
          pink: '#E11D48',   // Strategic Accent
          blue: '#0062FF',   // Tech Reliability
          ink: '#0F172A',    // High-contrast text
        }
      },
      fontSize: {
        // Clamp for fluid typography without breakpoints
        'display': 'clamp(2.5rem, 6vw, 5.5rem)',
        'h2': 'clamp(2rem, 4vw, 3.5rem)',
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    }
  }
}