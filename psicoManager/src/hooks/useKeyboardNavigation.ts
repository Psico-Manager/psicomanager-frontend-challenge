import { useEffect, useRef, useState } from 'react';

interface UseKeyboardNavigationProps {
	
	itemCount: number;
	
	initialIndex?: number;
	
	onIndexChange?: (index: number) => void;
	
	onActivate?: (index: number) => void;
	
	loop?: boolean;
	
	isActive?: boolean;
}

export const useKeyboardNavigation = ({
	itemCount,
	initialIndex = 0,
	onIndexChange,
	onActivate,
	loop = true,
	isActive = true,
}: UseKeyboardNavigationProps) => {
	const [currentIndex, setCurrentIndex] = useState(initialIndex);
	const containerRef = useRef<HTMLElement>(null);

	const updateIndex = (newIndex: number) => {
		setCurrentIndex(newIndex);
		onIndexChange?.(newIndex);
	};

	useEffect(() => {
		if (!isActive || itemCount === 0) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			const container = containerRef.current;
			if (!container || !container.contains(event.target as Node)) return;

			switch (event.key) {
				case 'ArrowDown':
				case 'ArrowRight':
					event.preventDefault();
					if (currentIndex < itemCount - 1) {
						updateIndex(currentIndex + 1);
					} else if (loop) {
						updateIndex(0);
					}
					break;

				case 'ArrowUp':
				case 'ArrowLeft':
					event.preventDefault();
					if (currentIndex > 0) {
						updateIndex(currentIndex - 1);
					} else if (loop) {
						updateIndex(itemCount - 1);
					}
					break;

				case 'Home':
					event.preventDefault();
					updateIndex(0);
					break;

				case 'End':
					event.preventDefault();
					updateIndex(itemCount - 1);
					break;

				case 'Enter':
				case ' ':
					event.preventDefault();
					onActivate?.(currentIndex);
					break;
			}
		};

		document.addEventListener('keydown', handleKeyDown);
		return () => document.removeEventListener('keydown', handleKeyDown);
	}, [currentIndex, itemCount, onIndexChange, onActivate, loop, isActive]);

	useEffect(() => {
		if (currentIndex >= itemCount && itemCount > 0) {
			updateIndex(Math.max(0, itemCount - 1));
		}
	}, [itemCount, currentIndex]);

	return {
		currentIndex,
		setCurrentIndex: updateIndex,
		containerRef,
	};
};
