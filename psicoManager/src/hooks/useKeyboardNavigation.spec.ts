import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useKeyboardNavigation } from './useKeyboardNavigation';

describe('useKeyboardNavigation', () => {
  let container: HTMLDivElement;
  let onIndexChange: ReturnType<typeof vi.fn>;
  let onActivate: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.clearAllMocks();
    onIndexChange = vi.fn();
    onActivate = vi.fn();

    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.removeChild(container);
  });

  it('should return initial state correctly', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 5,
        initialIndex: 2
      })
    );
    
    expect(result.current.currentIndex).toBe(2);
    expect(result.current.setCurrentIndex).toBeInstanceOf(Function);
    expect(result.current.containerRef).toHaveProperty('current');
  });

  it('should start with default initial index', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 5
      })
    );
    
    expect(result.current.currentIndex).toBe(0);
  });

  it('should handle ArrowDown navigation', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 3,
        initialIndex: 0,
        onIndexChange
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });

    const event = new KeyboardEvent('keydown', { 
      key: 'ArrowDown',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    event.preventDefault = vi.fn();
    
    act(() => {
      document.dispatchEvent(event);
    });
    
    expect(event.preventDefault).toHaveBeenCalled();
    expect(onIndexChange).toHaveBeenCalledWith(1);
    expect(result.current.currentIndex).toBe(1);
  });

  it('should handle ArrowUp navigation', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 3,
        initialIndex: 2,
        onIndexChange
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });

    const event = new KeyboardEvent('keydown', { 
      key: 'ArrowUp',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    event.preventDefault = vi.fn();
    
    act(() => {
      document.dispatchEvent(event);
    });
    
    expect(event.preventDefault).toHaveBeenCalled();
    expect(onIndexChange).toHaveBeenCalledWith(1);
    expect(result.current.currentIndex).toBe(1);
  });

  it('should handle ArrowRight navigation', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 3,
        initialIndex: 0,
        onIndexChange
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });
    
    const event = new KeyboardEvent('keydown', { 
      key: 'ArrowRight',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    event.preventDefault = vi.fn();
    
    act(() => {
      document.dispatchEvent(event);
    });
    
    expect(event.preventDefault).toHaveBeenCalled();
    expect(result.current.currentIndex).toBe(1);
  });

  it('should handle ArrowLeft navigation', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 3,
        initialIndex: 2,
        onIndexChange
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });
    
    const event = new KeyboardEvent('keydown', { 
      key: 'ArrowLeft',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    event.preventDefault = vi.fn();
    
    act(() => {
      document.dispatchEvent(event);
    });
    
    expect(event.preventDefault).toHaveBeenCalled();
    expect(result.current.currentIndex).toBe(1);
  });

  it('should handle Home key navigation', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 5,
        initialIndex: 3,
        onIndexChange
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });
    
    const event = new KeyboardEvent('keydown', { 
      key: 'Home',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    event.preventDefault = vi.fn();
    
    act(() => {
      document.dispatchEvent(event);
    });
    
    expect(event.preventDefault).toHaveBeenCalled();
    expect(onIndexChange).toHaveBeenCalledWith(0);
    expect(result.current.currentIndex).toBe(0);
  });

  it('should handle End key navigation', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 5,
        initialIndex: 1,
        onIndexChange
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });
    
    const event = new KeyboardEvent('keydown', { 
      key: 'End',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    event.preventDefault = vi.fn();
    
    act(() => {
      document.dispatchEvent(event);
    });
    
    expect(event.preventDefault).toHaveBeenCalled();
    expect(onIndexChange).toHaveBeenCalledWith(4);
    expect(result.current.currentIndex).toBe(4);
  });

  it('should handle Enter key activation', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 3,
        initialIndex: 1,
        onActivate
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });
    
    const event = new KeyboardEvent('keydown', { 
      key: 'Enter',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    event.preventDefault = vi.fn();
    
    act(() => {
      document.dispatchEvent(event);
    });
    
    expect(event.preventDefault).toHaveBeenCalled();
    expect(onActivate).toHaveBeenCalledWith(1);
  });

  it('should handle Space key activation', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 3,
        initialIndex: 2,
        onActivate
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });
    
    const event = new KeyboardEvent('keydown', { 
      key: ' ',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    event.preventDefault = vi.fn();
    
    act(() => {
      document.dispatchEvent(event);
    });
    
    expect(event.preventDefault).toHaveBeenCalled();
    expect(onActivate).toHaveBeenCalledWith(2);
  });

  it('should loop from last to first when loop is enabled', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 3,
        initialIndex: 2, // Last item
        loop: true,
        onIndexChange
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });
    
    const event = new KeyboardEvent('keydown', { 
      key: 'ArrowDown',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    
    act(() => {
      document.dispatchEvent(event);
    });
    
    expect(onIndexChange).toHaveBeenCalledWith(0);
    expect(result.current.currentIndex).toBe(0);
  });

  it('should loop from first to last when loop is enabled', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 3,
        initialIndex: 0, // First item
        loop: true,
        onIndexChange
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });
    
    const event = new KeyboardEvent('keydown', { 
      key: 'ArrowUp',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    
    act(() => {
      document.dispatchEvent(event);
    });
    
    expect(onIndexChange).toHaveBeenCalledWith(2);
    expect(result.current.currentIndex).toBe(2);
  });

  it('should not loop when loop is disabled', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 3,
        initialIndex: 2,
        loop: false,
        onIndexChange
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });
    
    const event = new KeyboardEvent('keydown', { 
      key: 'ArrowDown',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    
    act(() => {
      document.dispatchEvent(event);
    });

    expect(onIndexChange).not.toHaveBeenCalled();
    expect(result.current.currentIndex).toBe(2);
  });

  it('should not respond to keys when isActive is false', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 3,
        initialIndex: 0,
        isActive: false,
        onIndexChange
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });
    
    const event = new KeyboardEvent('keydown', { 
      key: 'ArrowDown',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    
    act(() => {
      document.dispatchEvent(event);
    });
    
    expect(onIndexChange).not.toHaveBeenCalled();
    expect(result.current.currentIndex).toBe(0);
  });

  it('should not respond to keys from outside container', () => {
    const outsideElement = document.createElement('div');
    document.body.appendChild(outsideElement);
    
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 3,
        initialIndex: 0,
        onIndexChange
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });
    
    const event = new KeyboardEvent('keydown', { 
      key: 'ArrowDown',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: outsideElement });
    
    act(() => {
      document.dispatchEvent(event);
    });
    
    expect(onIndexChange).not.toHaveBeenCalled();
    
    document.body.removeChild(outsideElement);
  });

  it('should update index programmatically', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 5,
        initialIndex: 0,
        onIndexChange
      })
    );
    
    act(() => {
      result.current.setCurrentIndex(3);
    });
    
    expect(result.current.currentIndex).toBe(3);
    expect(onIndexChange).toHaveBeenCalledWith(3);
  });

  it('should reset index when itemCount decreases below current index', () => {
    const { result, rerender } = renderHook(
      ({ itemCount }) => useKeyboardNavigation({
        itemCount,
        initialIndex: 3,
        onIndexChange
      }),
      { initialProps: { itemCount: 5 } }
    );
    
    expect(result.current.currentIndex).toBe(3);

    rerender({ itemCount: 2 });
    
    expect(result.current.currentIndex).toBe(1); // Should be itemCount - 1
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });

  it('should handle zero itemCount', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 0,
        onIndexChange
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });
    
    const event = new KeyboardEvent('keydown', { 
      key: 'ArrowDown',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    
    act(() => {
      document.dispatchEvent(event);
    });

    expect(onIndexChange).not.toHaveBeenCalled();
  });

  it('should ignore unhandled keys', () => {
    const { result } = renderHook(() => 
      useKeyboardNavigation({
        itemCount: 3,
        initialIndex: 1,
        onIndexChange
      })
    );

    act(() => {
      if (result.current.containerRef) {
        (result.current.containerRef as any).current = container;
      }
    });
    
    const event = new KeyboardEvent('keydown', { 
      key: 'Escape',
      bubbles: true 
    });
    Object.defineProperty(event, 'target', { value: container });
    event.preventDefault = vi.fn();
    
    act(() => {
      document.dispatchEvent(event);
    });
    
    expect(event.preventDefault).not.toHaveBeenCalled();
    expect(onIndexChange).not.toHaveBeenCalled();
    expect(result.current.currentIndex).toBe(1);
  });
});
