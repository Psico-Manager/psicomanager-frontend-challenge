import type { Theme } from './theme';

export const media = {

	mobile: (styles: string) => `@media (min-width: 320px) { ${styles} }`,
	mobileLg: (styles: string) => `@media (min-width: 480px) { ${styles} }`,
	tablet: (styles: string) => `@media (min-width: 768px) { ${styles} }`,
	tabletLg: (styles: string) => `@media (min-width: 1024px) { ${styles} }`,
	desktop: (styles: string) => `@media (min-width: 1280px) { ${styles} }`,
	desktopLg: (styles: string) => `@media (min-width: 1440px) { ${styles} }`,
	desktopXl: (styles: string) => `@media (min-width: 1920px) { ${styles} }`,

	maxMobile: (styles: string) => `@media (max-width: 479px) { ${styles} }`,
	maxTablet: (styles: string) => `@media (max-width: 767px) { ${styles} }`,
	maxDesktop: (styles: string) => `@media (max-width: 1279px) { ${styles} }`,

	onlyMobile: (styles: string) => `@media (max-width: 767px) { ${styles} }`,
	onlyTablet: (styles: string) => `@media (min-width: 768px) and (max-width: 1279px) { ${styles} }`,
	onlyDesktop: (styles: string) => `@media (min-width: 1280px) { ${styles} }`,

	sm: (styles: string) => `@media (min-width: 640px) { ${styles} }`,
	md: (styles: string) => `@media (min-width: 768px) { ${styles} }`,
	lg: (styles: string) => `@media (min-width: 1024px) { ${styles} }`,
	xl: (styles: string) => `@media (min-width: 1280px) { ${styles} }`,
	'2xl': (styles: string) => `@media (min-width: 1536px) { ${styles} }`,

	maxSm: (styles: string) => `@media (max-width: 639px) { ${styles} }`,
	maxMd: (styles: string) => `@media (max-width: 767px) { ${styles} }`,
	maxLg: (styles: string) => `@media (max-width: 1023px) { ${styles} }`,
	maxXl: (styles: string) => `@media (max-width: 1279px) { ${styles} }`,

	between: (min: string, max: string) => (styles: string) =>
		`@media (min-width: ${min}) and (max-width: ${max}) { ${styles} }`,
};

export const getColor = (theme: Theme, path: string): string => {
	const keys = path.split('.');
	let value: any = theme.colors;

	for (const key of keys) {
		value = value?.[key];
	}

	return value || '#000000';
};

export const gradient = {
	linear: (direction: string, ...colors: string[]) => `linear-gradient(${direction}, ${colors.join(', ')})`,
	radial: (shape: string, ...colors: string[]) => `radial-gradient(${shape}, ${colors.join(', ')})`,
};

export const hover = (styles: string) => `
	transition: all 0.2s ease;
	&:hover {
		${styles}
	}
`;

export const focus = (color?: string) => `
	&:focus-visible {
		outline: 2px solid ${color || 'currentColor'};
		outline-offset: 2px;
	}
`;

export const truncate = (lines: number = 1) => {
	if (lines === 1) {
		return `
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		`;
	}

	return `
		display: -webkit-box;
		-webkit-line-clamp: ${lines};
		-webkit-box-orient: vertical;
		overflow: hidden;
	`;
};

export const flexCenter = (direction: 'row' | 'column' = 'row') => `
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: ${direction};
`;

export const grid = (columns: number, gap?: string) => `
	display: grid;
	grid-template-columns: repeat(${columns}, 1fr);
	gap: ${gap || '1rem'};
`;

export const absoluteCenter = () => `
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
`;

export const customScrollbar = (theme: Theme, width: string = '8px') => `
	&::-webkit-scrollbar {
		width: ${width};
		height: ${width};
	}

	&::-webkit-scrollbar-track {
		background: ${theme.colors.neutral[10]};
		border-radius: ${theme.borderRadius.md};
	}

	&::-webkit-scrollbar-thumb {
		background: ${theme.colors.neutral[30]};
		border-radius: ${theme.borderRadius.md};
		
		&:hover {
			background: ${theme.colors.neutral[40]};
		}
	}
`;

export const shadow = (theme: Theme, size: 'sm' | 'md' | 'lg' | 'xl', opacity: number = 1) => {
	const shadows = theme.shadows;
	const shadowValue = shadows[size];

	if (opacity === 1) return shadowValue;

	return shadowValue.replace(/rgba\((\d+,\s*\d+,\s*\d+),\s*[\d.]+\)/g, (_, rgb) => `rgba(${rgb}, ${opacity})`);
};

export type MediaQuery = keyof typeof media;
export type SpacingKey = keyof Theme['spacing'];
export type ColorPath = string;
export type BorderRadiusKey = keyof Theme['borderRadius'];
export type FontSizeKey = keyof Theme['typography']['fontSize'];
export type FontWeightKey = keyof Theme['typography']['fontWeight'];
