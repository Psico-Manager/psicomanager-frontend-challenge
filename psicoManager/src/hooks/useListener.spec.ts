import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useListener } from './useListener';

const mockAddEventListener = vi.fn();
const mockRemoveEventListener = vi.fn();
const mockDispatchEvent = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();

  Object.defineProperty(window, 'addEventListener', {
    writable: true,
    value: mockAddEventListener,
  });
  
  Object.defineProperty(window, 'removeEventListener', {
    writable: true,
    value: mockRemoveEventListener,
  });
  
  Object.defineProperty(window, 'dispatchEvent', {
    writable: true,
    value: mockDispatchEvent,
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useListener', () => {
  it('should return an object with id, emit, and listen properties', () => {
    const eventId = 'test-event';
    const { result } = renderHook(() => useListener(eventId));
    
    expect(result.current).toHaveProperty('id', eventId);
    expect(result.current).toHaveProperty('emit');
    expect(result.current).toHaveProperty('listen');
    expect(typeof result.current.emit).toBe('function');
    expect(typeof result.current.listen).toBe('function');
  });

  it('should emit custom events with correct event id', () => {
    const eventId = 'custom-event';
    const { result } = renderHook(() => useListener(eventId));
    
    act(() => {
      result.current.emit({ message: 'test data' });
    });
    
    expect(mockDispatchEvent).toHaveBeenCalledTimes(1);
    const dispatchedEvent = mockDispatchEvent.mock.calls[0][0];
    expect(dispatchedEvent.type).toBe(eventId);
    expect(dispatchedEvent.detail).toEqual({ message: 'test data' });
  });

  it('should emit event with empty object when no data is provided', () => {
    const eventId = 'empty-event';
    const { result } = renderHook(() => useListener(eventId));
    
    act(() => {
      result.current.emit();
    });
    
    expect(mockDispatchEvent).toHaveBeenCalledTimes(1);
    const dispatchedEvent = mockDispatchEvent.mock.calls[0][0];
    expect(dispatchedEvent.type).toBe(eventId);
    expect(dispatchedEvent.detail).toEqual({});
  });

  it('should handle different data types in emit', () => {
    const eventId = 'data-types-event';
    const { result } = renderHook(() => useListener(eventId));

    act(() => {
      result.current.emit('string data');
    });

    act(() => {
      result.current.emit(42);
    });

    act(() => {
      result.current.emit({ key: 'value', nested: { data: true } });
    });

    act(() => {
      result.current.emit([1, 2, 3]);
    });
    
    expect(mockDispatchEvent).toHaveBeenCalledTimes(4);
    
    const calls = mockDispatchEvent.mock.calls;
    expect(calls[0][0].detail).toBe('string data');
    expect(calls[1][0].detail).toBe(42);
    expect(calls[2][0].detail).toEqual({ key: 'value', nested: { data: true } });
    expect(calls[3][0].detail).toEqual([1, 2, 3]);
  });

  it('should register event listener when listen is called', () => {
    const eventId = 'listen-event';
    const mockCallback = vi.fn();
    
    const TestComponent = () => {
      const listener = useListener(eventId);
      listener.listen(mockCallback);
      return null;
    };
    
    renderHook(() => TestComponent());
    
    expect(mockAddEventListener).toHaveBeenCalledTimes(1);
    expect(mockAddEventListener).toHaveBeenCalledWith(
      eventId,
      expect.any(Function)
    );
  });

  it('should remove event listener on cleanup', () => {
    const eventId = 'cleanup-event';
    const mockCallback = vi.fn();
    
    const TestComponent = () => {
      const listener = useListener(eventId);
      listener.listen(mockCallback);
      return null;
    };
    
    const { unmount } = renderHook(() => TestComponent());

    unmount();
    
    expect(mockRemoveEventListener).toHaveBeenCalledTimes(1);
    expect(mockRemoveEventListener).toHaveBeenCalledWith(
      eventId,
      expect.any(Function)
    );
  });

  it('should handle multiple listeners with different ids', () => {
    const eventId1 = 'event-1';
    const eventId2 = 'event-2';
    const mockCallback1 = vi.fn();
    const mockCallback2 = vi.fn();
    
    const TestComponent = () => {
      const listener1 = useListener(eventId1);
      const listener2 = useListener(eventId2);
      
      listener1.listen(mockCallback1);
      listener2.listen(mockCallback2);
      
      return null;
    };
    
    renderHook(() => TestComponent());
    
    expect(mockAddEventListener).toHaveBeenCalledTimes(2);
    expect(mockAddEventListener).toHaveBeenNthCalledWith(
      1,
      eventId1,
      expect.any(Function)
    );
    expect(mockAddEventListener).toHaveBeenNthCalledWith(
      2,
      eventId2,
      expect.any(Function)
    );
  });

  it('should maintain consistent id across re-renders', () => {
    const eventId = 'consistent-id';
    const { result, rerender } = renderHook(() => useListener(eventId));
    
    const initialId = result.current.id;
    
    rerender();
    
    expect(result.current.id).toBe(initialId);
  });

  it('should create new CustomEvent with correct structure', () => {
    const eventId = 'structure-test';
    const testData = { test: 'data', number: 123 };
    const { result } = renderHook(() => useListener(eventId));
    
    act(() => {
      result.current.emit(testData);
    });
    
    const dispatchedEvent = mockDispatchEvent.mock.calls[0][0];
    expect(dispatchedEvent).toBeInstanceOf(CustomEvent);
    expect(dispatchedEvent.type).toBe(eventId);
    expect(dispatchedEvent.detail).toEqual(testData);
  });
});
