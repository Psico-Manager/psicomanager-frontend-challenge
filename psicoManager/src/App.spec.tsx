import { render } from '@/test-utils';
import { describe, it, expect } from 'vitest';

import { App } from './App';

describe('App', () => {
	it('should render without crashing', () => {
		const { container } = render(<App />);

		expect(container).toBeInTheDocument();

		expect(container.querySelector('.main')).toBeInTheDocument();
	});
});
