export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#faf7f2',
        cream: '#f4efe6',
        'cream-deep': '#ebe3d5',
        ink: '#141312',
        'ink-soft': '#4a453e',
        'ink-muted': '#70695f',
        terracotta: '#c45229',
        'terracotta-dark': '#a3401d',
        bronze: '#b07d4f',
        obsidian: '#11100f',
        charcoal: '#191715',
      },
      fontFamily: {
        heading: ['Oswald', 'Impact', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
};
