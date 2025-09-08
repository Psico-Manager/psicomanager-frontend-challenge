import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useFocusTrap } from './useFocusTrap';

const createMockElement = (tag: string, disabled = false) => {
  const element = document.createElement(tag);
  if (disabled) element.setAttribute('disabled', 'true');
  element.focus = vi.fn();
  return element;
};

describe('useFocusTrap', () => {
  let container: HTMLDivElement;
  let button1: HTMLButtonElement;
  let button2: HTMLButtonElement;
  let input: HTMLInputElement;
  let disabledButton: HTMLButtonElement;

  beforeEach(() => {

    vi.clearAllMocks();

    container = document.createElement('div');
    button1 = createMockElement('button') as HTMLButtonElement;
    button2 = createMockElement('button') as HTMLButtonElement;
    input = createMockElement('input') as HTMLInputElement;
    disabledButton = createMockElement('button', true) as HTMLButtonElement;
    
    button1.textContent = 'Button 1';
    button2.textContent = 'Button 2';
    input.type = 'text';
    
    container.appendChild(button1);
    container.appendChild(input);
    container.appendChild(disabledButton);
    container.appendChild(button2);
    
    document.body.appendChild(container);

    vi.spyOn(container, 'querySelectorAll').mockReturnValue([
      button1, input, button2
    ] as any);
  });

  afterEach(() => {
    document.body.removeChild(container);
    vi.restoreAllMocks();
  });

  it('should return a ref object', () => {
    const { result } = renderHook(() => useFocusTrap(false));
    
    expect(result.current).toHaveProperty('current');
    expect(result.current.current).toBeNull(); // Initially null
  });

  it('should not activate focus trap when isActive is false', () => {
    const { result } = renderHook(() => useFocusTrap(false));

    act(() => {
      if (result.current) {
        (result.current as any).current = container;
      }
    });

    expect(button1.focus).not.toHaveBeenCalled();
  });

  it('should focus first focusable element when activated', async () => {
    const { result, rerender } = renderHook(({ isActive }) => useFocusTrap(isActive), {
      initialProps: { isActive: false }
    });

    act(() => {
      if (result.current) {
        (result.current as any).current = container;
      }
    });

    rerender({ isActive: true });

    await new Promise(resolve => setTimeout(resolve, 150));
    
    expect(button1.focus).toHaveBeenCalled();
  });

  it('should save and restore previous active element', () => {
    const previousElement = createMockElement('button') as HTMLButtonElement;
    document.body.appendChild(previousElement);

    Object.defineProperty(document, 'activeElement', {
      value: previousElement,
      configurable: true
    });
    
    const { result, rerender, unmount } = renderHook(
      ({ isActive }) => useFocusTrap(isActive),
      { initialProps: { isActive: false } }
    );

    act(() => {
      if (result.current) {
        (result.current as any).current = container;
      }
    });

    rerender({ isActive: true });

    unmount();
    
    expect(previousElement.focus).toHaveBeenCalled();
    
    document.body.removeChild(previousElement);
  });

  it('should handle Tab key navigation forward', () => {
    const { result, rerender } = renderHook(
      ({ isActive }) => useFocusTrap(isActive),
      { initialProps: { isActive: false } }
    );

    act(() => {
      if (result.current) {
        (result.current as any).current = container;
      }
    });

    rerender({ isActive: true });

    Object.defineProperty(document, 'activeElement', {
      value: button2,
      configurable: true
    });

    const tabEvent = new KeyboardEvent('keydown', { 
      key: 'Tab', 
      bubbles: true 
    });
    tabEvent.preventDefault = vi.fn();
    
    act(() => {
      document.dispatchEvent(tabEvent);
    });
    
    expect(tabEvent.preventDefault).toHaveBeenCalled();
    expect(button1.focus).toHaveBeenCalled();
  });

  it('should handle Shift+Tab key navigation backward', () => {
    const { result, rerender } = renderHook(
      ({ isActive }) => useFocusTrap(isActive),
      { initialProps: { isActive: false } }
    );

    act(() => {
      if (result.current) {
        (result.current as any).current = container;
      }
    });

    rerender({ isActive: true });

    Object.defineProperty(document, 'activeElement', {
      value: button1,
      configurable: true
    });

    const shiftTabEvent = new KeyboardEvent('keydown', { 
      key: 'Tab', 
      shiftKey: true,
      bubbles: true 
    });
    shiftTabEvent.preventDefault = vi.fn();
    
    act(() => {
      document.dispatchEvent(shiftTabEvent);
    });
    
    expect(shiftTabEvent.preventDefault).toHaveBeenCalled();
    expect(button2.focus).toHaveBeenCalled();
  });

  it('should ignore non-Tab keys', () => {
    const { result, rerender } = renderHook(
      ({ isActive }) => useFocusTrap(isActive),
      { initialProps: { isActive: false } }
    );

    act(() => {
      if (result.current) {
        (result.current as any).current = container;
      }
    });

    rerender({ isActive: true });

    const enterEvent = new KeyboardEvent('keydown', { 
      key: 'Enter', 
      bubbles: true 
    });
    enterEvent.preventDefault = vi.fn();
    
    act(() => {
      document.dispatchEvent(enterEvent);
    });
    
    expect(enterEvent.preventDefault).not.toHaveBeenCalled();
  });

  it('should handle container without focusable elements', async () => {
    const emptyContainer = document.createElement('div');
    document.body.appendChild(emptyContainer);

    vi.spyOn(emptyContainer, 'querySelectorAll').mockReturnValue([] as any);
    
    const { result, rerender } = renderHook(
      ({ isActive }) => useFocusTrap(isActive),
      { initialProps: { isActive: false } }
    );

    act(() => {
      if (result.current) {
        (result.current as any).current = emptyContainer;
      }
    });

    rerender({ isActive: true });

    await new Promise(resolve => setTimeout(resolve, 150));

    expect(button1.focus).not.toHaveBeenCalled();
    
    document.body.removeChild(emptyContainer);
  });

  it('should handle Tab navigation with no focusable elements', () => {
    const emptyContainer = document.createElement('div');
    document.body.appendChild(emptyContainer);

    vi.spyOn(emptyContainer, 'querySelectorAll').mockReturnValue([] as any);
    
    const { result, rerender } = renderHook(
      ({ isActive }) => useFocusTrap(isActive),
      { initialProps: { isActive: false } }
    );

    act(() => {
      if (result.current) {
        (result.current as any).current = emptyContainer;
      }
    });

    rerender({ isActive: true });

    const tabEvent = new KeyboardEvent('keydown', { 
      key: 'Tab', 
      bubbles: true 
    });
    tabEvent.preventDefault = vi.fn();
    
    act(() => {
      document.dispatchEvent(tabEvent);
    });

    expect(tabEvent.preventDefault).not.toHaveBeenCalled();
    
    document.body.removeChild(emptyContainer);
  });

  it('should cleanup event listeners on unmount', () => {
    const removeEventListenerSpy = vi.spyOn(document, 'removeEventListener');
    
    const { result, rerender, unmount } = renderHook(
      ({ isActive }) => useFocusTrap(isActive),
      { initialProps: { isActive: false } }
    );

    act(() => {
      if (result.current) {
        (result.current as any).current = container;
      }
    });

    rerender({ isActive: true });

    unmount();
    
    expect(removeEventListenerSpy).toHaveBeenCalledWith('keydown', expect.any(Function));
  });
});
