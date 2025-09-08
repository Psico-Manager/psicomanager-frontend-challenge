import { useRouterTitle } from '@/stores/router';
import { useFavicon } from '@/stores/ui';
import { useEffect } from 'react';

export const DocumentHead: React.FC = () => {
	const title = useRouterTitle();
	const favicon = useFavicon();

	useEffect(() => {
		document.title = `PsicoManager${title ? ` - ${title}` : ''}`;
	}, [title]);

	useEffect(() => {
		try {
			const oldLinks = document.querySelectorAll('link[rel="icon"]');
			for (const link of oldLinks) {
				link.remove();
			}
		} catch (error) {}

		const link = document.createElement('link');
		link.rel = 'icon';
		link.href = favicon.length > 0 ? favicon : '/favicon.ico';
		document.head.appendChild(link);

		return () => {
			link?.remove?.();
		};
	}, [favicon]);

	return null;
};
