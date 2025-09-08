export const theme = {
	colors: {
		primary: {
			0: '#334094',
			10: '#D5DBFF',
			20: '#96A5FF',
			30: '#00127A',
			40: '#000C52',
		},
		secondary: {
			0: '#005359',
			10: '#00C4D1',
			20: '#99E8ED',
		},
		neutral: {
			0: '#FFFFFF',
			5: '#F5F5F5',
			10: '#EFF0F0',
			20: '#E8E9E9',
			30: '#CCD1D3',
			40: '#AEB9BF',
			50: '#90A4AE',
			60: '#7D8C94',
			70: '#677176',
			80: '#4C5153',
			90: '#3D3D3D',
		},
		feedback: {
			success: {
				light: '#DEF7E4',
				medium: '#28A745',
				dark: '#1C7330',
			},
			warning: {
				light: '#FFFAD6',
				medium: '#F4D400',
				dark: '#CCB400',
			},
			information: {
				light: '#ECF5FE',
				medium: '#2196F3',
				dark: '#042C4E',
			},
			error: {
				light: '#FEF2EC',
				medium: '#F44336',
				dark: '#83171A',
			},
		},
	},
	shadows: {
		sm: '0px 2px 4px rgba(125, 140, 148, 0.1)',
		md: '0px 4px 8px rgba(125, 140, 148, 0.15)',
		lg: '0px 8px 16px rgba(125, 140, 148, 0.2)',
		xl: '0px 12px 24px rgba(125, 140, 148, 0.25)',
		16: '0px 4px 16px rgba(125, 140, 148, 0.5)',
		32: '0px 8px 32px rgba(125, 140, 148, 0.5)',
	},
	spacing: {
		xs: '0.25rem', // 4px
		sm: '0.5rem', // 8px
		md: '1rem', // 16px
		lg: '1.5rem', // 24px
		xl: '2rem', // 32px
		'2xl': '3rem', // 48px
		'3xl': '4rem', // 64px
	},
	borderRadius: {
		none: '0',
		sm: '0.125rem', // 2px
		md: '0.25rem', // 4px
		lg: '0.5rem', // 8px
		xl: '0.75rem', // 12px
		'2xl': '1rem', // 16px
		full: '9999px',
	},
	typography: {
		fontFamily: {
			sans: "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
			mono: "'Fira Code', 'Monaco', 'Cascadia Code', 'Roboto Mono', monospace",
		},
		fontSize: {
			xs: '0.75rem', // 12px
			sm: '0.875rem', // 14px
			base: '1rem', // 16px
			lg: '1.125rem', // 18px
			xl: '1.25rem', // 20px
			'2xl': '1.5rem', // 24px
			'3xl': '1.875rem', // 30px
			'4xl': '2.25rem', // 36px
		},
		fontWeight: {
			normal: '400',
			medium: '500',
			semibold: '600',
			bold: '700',
		},
		lineHeight: {
			tight: '1.25',
			normal: '1.5',
			relaxed: '1.75',
		},
	},
	transitions: {
		fast: '0.15s ease',
		normal: '0.2s ease',
		slow: '0.3s ease',
	},
	zIndex: {
		dropdown: 1000,
		sticky: 1020,
		fixed: 1030,
		modal: 1040,
		popover: 1050,
		tooltip: 1060,
	},
	breakpoints: {

		mobile: '320px', // Mobile pequeno
		mobileLg: '480px', // Mobile grande
		tablet: '768px', // Tablet
		tabletLg: '1024px', // Tablet grande / Desktop pequeno
		desktop: '1280px', // Desktop
		desktopLg: '1440px', // Desktop grande
		desktopXl: '1920px', // Desktop extra grande

		sm: '640px',
		md: '768px',
		lg: '1024px',
		xl: '1280px',
		'2xl': '1536px',
	},
};

export type Theme = typeof theme;
