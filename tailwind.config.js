export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { olive: 'var(--olive)', cream: 'var(--cream)', peach: 'var(--peach)', cocoa: 'var(--cocoa)' },
    fontFamily: { display: ['Fraunces', 'serif'], sans: ['Inter', 'sans-serif'] },
    boxShadow: { soft: '0 10px 40px -12px rgba(52,45,39,.18)' } } },
}
