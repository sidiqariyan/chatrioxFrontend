/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // 🚨 FIXED: Changed from ['class', 'class'] to 'class'
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
  	extend: {
  		fontFamily: {
			        'heading': ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        'body': ['Inter', 'Roboto', 'system-ui', 'sans-serif'],

  			sans: [
  				'Inter',
  				'system-ui',
  				'sans-serif'
  			],
  			display: [
  				'Montserrat',
  				'system-ui',
  				'sans-serif'
  			]
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
			        navy: {
          DEFAULT: "#071B2C",
          50: "#F0F4F8",
          100: "#D1DCE5",
          200: "#A3B9CC",
          300: "#7496B3",
          400: "#46739A",
          500: "#1F4F73",
          600: "#184059",
          700: "#10303F",
          800: "#092026",
          900: "#071B2C",
        },
        electric: {
          DEFAULT: "#0A84FF",
          50: "#E6F3FF",
          100: "#CCE7FF",
          200: "#99CFFF",
          300: "#66B7FF",
          400: "#339FFF",
          500: "#0A84FF",
          600: "#0070E6",
          700: "#005CB3",
          800: "#004880",
          900: "#00344D",
        },
        mint: {
          DEFAULT: "#20C997",
          50: "#E8F9F4",
          100: "#D1F3E9",
          200: "#A3E7D3",
          300: "#75DBBD",
          400: "#47CFA7",
          500: "#20C997",
          600: "#1BA17A",
          700: "#15795C",
          800: "#10513E",
          900: "#0A291F",
        },

  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};