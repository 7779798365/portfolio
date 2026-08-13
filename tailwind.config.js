/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#05060A',
        surface: '#0B0D14',
        'surface-2': '#11141D',
        'surface-3': '#161A24',
        border: 'rgba(255,255,255,0.08)',
        text: '#E6E8EE',
        'text-dim': '#9AA0AE',
        'text-muted': '#6B7280',
        'accent-1': '#5B8CFF',
        'accent-2': '#8B5CF6',
        'accent-3': '#22D3EE',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle, var(--tw-gradient-stops))',
        'gradient-brand': 'linear-gradient(135deg, #5B8CFF 0%, #8B5CF6 100%)',
        'gradient-brand-soft':
          'linear-gradient(135deg, rgba(91,140,255,0.15) 0%, rgba(139,92,246,0.15) 100%)',
        'gradient-aurora':
          'conic-gradient(from 180deg at 50% 50%, #5B8CFF 0deg, #8B5CF6 120deg, #22D3EE 240deg, #5B8CFF 360deg)',
        'gradient-mesh':
          'radial-gradient(at 20% 20%, rgba(91,140,255,0.18) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(139,92,246,0.18) 0px, transparent 50%), radial-gradient(at 50% 80%, rgba(34,211,238,0.10) 0px, transparent 50%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(91,140,255,0.25)',
        'glow-strong': '0 0 80px rgba(91,140,255,0.45)',
        'glow-purple': '0 0 40px rgba(139,92,246,0.25)',
        'glow-cyan': '0 0 40px rgba(34,211,238,0.25)',
        'card': '0 1px 0 rgba(255,255,255,0.04) inset, 0 30px 60px -30px rgba(0,0,0,0.6)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-20px) translateX(10px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(20px) translateX(-15px)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'aurora-pan': {
          '0%, 100%': { transform: 'translate3d(0,0,0) rotate(0deg) scale(1)' },
          '50%': { transform: 'translate3d(2%, -2%, 0) rotate(8deg) scale(1.05)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.8)', opacity: '0.8' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'blink': {
          '0%, 50%, 100%': { opacity: '1' },
          '25%, 75%': { opacity: '0' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        glow: 'glow 3s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s ease-out',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'aurora-pan': 'aurora-pan 18s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'blink': 'blink 1.1s step-end infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
      },
    },
  },
  plugins: [],
}
