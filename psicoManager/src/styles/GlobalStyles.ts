import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
	
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
	}

	html,
	body,
	#root {
		height: 100%;
		margin: 0;
		font-size: 16px;
		scroll-behavior: smooth;
	}

	body {
		font-family: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Oxygen',
			'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
		line-height: 1.6;
		color: ${({ theme }) => theme.colors.neutral[90]};
		background-color: ${({ theme }) => theme.colors.neutral[5]};
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
	}

	.main {
		min-height: 100vh;
		width: 100%;
	}

	a {
		color: ${({ theme }) => theme.colors.primary[0]};
		text-decoration: none;
		transition: color 0.2s ease;

		&:hover {
			color: ${({ theme }) => theme.colors.primary[30]};
		}
	}

	button,
	input[type='submit'],
	input[type='reset'] {
		background: none;
		color: inherit;
		border: none;
		padding: 0;
		font: inherit;
		cursor: pointer;
		outline: inherit;
		transition: all 0.2s ease;
	}

	input, textarea, select {
		font-family: inherit;
		border: none;
	}

	input:focus {
		outline: none;
	}

	li {
		list-style-type: none;
	}

	ul {
		list-style-type: none;
		margin: 0;
		padding: 0;
	}

	h1,
	h2,
	h3 {
		margin: 0;
	}

	img {
		max-width: 100%;
		height: auto;
		display: block;
	}

	code {
		font-family: 'Fira Code', 'Monaco', 'Cascadia Code', 'Roboto Mono', monospace;
		background-color: ${({ theme }) => theme.colors.neutral[10]};
		padding: 0.2rem 0.4rem;
		border-radius: 4px;
		font-size: 0.875rem;
	}

	::-webkit-scrollbar {
		width: 8px;
		height: 8px;
	}

	::-webkit-scrollbar-track {
		background: ${({ theme }) => theme.colors.neutral[10]};
		border-radius: 4px;
	}

	::-webkit-scrollbar-thumb {
		background: ${({ theme }) => theme.colors.neutral[30]};
		border-radius: 4px;
		
		&:hover {
			background: ${({ theme }) => theme.colors.neutral[40]};
		}
	}

	.custom-cursor-dropdown::-webkit-scrollbar {
		width: 8px;
	}

	.custom-cursor-dropdown::-webkit-scrollbar-track {
		border-radius: 4px;
	}

	.custom-cursor-dropdown::-webkit-scrollbar-thumb {
		background: #aeb9bf;
		border-radius: 4px;
	}

	.custom-cursor-dropdown::-webkit-scrollbar-thumb:hover {
		background: #bac6cc;
	}

	::selection {
		background-color: ${({ theme }) => theme.colors.primary[10]};
		color: ${({ theme }) => theme.colors.primary[30]};
	}

	:focus-visible {
		outline: 2px solid ${({ theme }) => theme.colors.primary[0]};
		outline-offset: 2px;
	}

	:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}

	.spin {
		-webkit-animation: spin 1s linear infinite;
	}

	@-moz-keyframes spin {
		from {
			-moz-transform: rotate(0deg);
		}
		to {
			-moz-transform: rotate(360deg);
		}
	}

	@-webkit-keyframes spin {
		from {
			-webkit-transform: rotate(0deg);
		}
		to {
			-webkit-transform: rotate(360deg);
		}
	}

	@keyframes spin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}

	@keyframes pulse {
		0%, 100% {
			opacity: 1;
		}
		50% {
			opacity: 0.5;
		}
	}

	@keyframes fadeIn {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@keyframes slideUp {
		from {
			transform: translateY(20px);
			opacity: 0;
		}
		to {
			transform: translateY(0);
			opacity: 1;
		}
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}

	@media print {
		* {
			background: transparent !important;
			color: black !important;
			box-shadow: none !important;
			text-shadow: none !important;
		}
		
		a, a:visited {
			text-decoration: underline;
		}
		
		img {
			page-break-inside: avoid;
		}
		
		p, h2, h3 {
			orphans: 3;
			widows: 3;
		}
		
		h2, h3 {
			page-break-after: avoid;
		}
	}
`;
