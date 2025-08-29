import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],
  theme: { extend: { colors: { navy: '#0B1220', teal: { 500: '#18B6A0' } } } },
  plugins: [],
}
export default config
