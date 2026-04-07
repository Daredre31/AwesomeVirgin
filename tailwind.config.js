
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cyber: {
          green:  '#00ff41',
          dim:    '#00cc34',
          dark:   '#080c08',
          card:   '#0c100c',
          border: '#1a2e1a',
          muted:  '#2d4a2d',
          text:   '#b8d4b8',
          faint:  '#000000',
          deep:   '#4a6a4a',
        }
      },
      fontFamily: {
        mono:    ['"JetBrains Mono"', 'monospace'],
        display: ['"Share Tech Mono"', 'monospace'],
      },
      fontSize: {
        'xxs':  '0.65rem',
        'tiny': '0.7rem',
      },
      boxShadow: {
        'glow':    '0 0 10px rgba(0,255,65,0.8), 0 0 20px rgba(0,255,65,0.4)',
        'glow-sm': '0 0 6px rgba(0,255,65,0.6)',
        'glow-md': '0 0 16px rgba(0,255,65,0.3)',
        'glow-lg': '0 0 28px rgba(0,255,65,0.4)',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        matrixFall: {
          '0%':   { transform: 'translateY(-100%)', opacity: '0.8' },
          '100%': { transform: 'translateY(110vh)',  opacity: '0' },
        },
        glitch: {
          '0%, 100%': { textShadow: '2px 0 #00ff41, -2px 0 #ff0040' },
          '33%':      { textShadow: '-2px 0 #00ff41, 2px 0 #ff0040' },
          '66%':      { textShadow: '0 2px #00ff41, 0 -2px #ff0040' },
        },
        pulseRing: {
          '0%':   { transform: 'scale(1)',   opacity: '0.7' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        blink:      'blink 1s infinite',
        fadeInUp:   'fadeInUp 0.6s ease forwards',
        matrixFall: 'matrixFall 4s linear infinite',
        glitch:     'glitch 0.4s infinite',
        pulseRing:  'pulseRing 2s ease-out infinite',
        float:      'float 4s ease-in-out infinite',
        spinSlow:   'spinSlow 8s linear infinite',
      },
    },
  },
  plugins: [],
}