import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useStateRef } from './useStateRef';

describe('useStateRef', () => {
  it('should initialize with the provided initial value', () => {
    const initialValue = 'test';
    const { result } = renderHook(() => useStateRef(initialValue));
    
    const [state, , stateRef] = result.current;
    
    expect(state).toBe(initialValue);
    expect(stateRef.current).toBe(initialValue);
  });

  it('should initialize with different data types', () => {
    const { result: stringResult } = renderHook(() => useStateRef('string'));
    const { result: numberResult } = renderHook(() => useStateRef(42));
    const { result: booleanResult } = renderHook(() => useStateRef(true));
    const { result: objectResult } = renderHook(() => useStateRef({ key: 'value' }));
    const { result: arrayResult } = renderHook(() => useStateRef([1, 2, 3]));
    
    expect(stringResult.current[0]).toBe('string');
    expect(numberResult.current[0]).toBe(42);
    expect(booleanResult.current[0]).toBe(true);
    expect(objectResult.current[0]).toEqual({ key: 'value' });
    expect(arrayResult.current[0]).toEqual([1, 2, 3]);
  });

  it('should update state and ref when setState is called with a value', () => {
    const { result } = renderHook(() => useStateRef('initial'));
    
    act(() => {
      const [, setState] = result.current;
      setState('updated');
    });
    
    const [state, , stateRef] = result.current;
    
    expect(state).toBe('updated');
    expect(stateRef.current).toBe('updated');
  });

  it('should update state and ref when setState is called with a function', () => {
    const { result } = renderHook(() => useStateRef(10));
    
    act(() => {
      const [, setState] = result.current;
      setState((prev) => prev * 2);
    });
    
    const [state, , stateRef] = result.current;
    
    expect(state).toBe(20);
    expect(stateRef.current).toBe(20);
  });

  it('should provide synchronous access to current state via ref', () => {
    const { result } = renderHook(() => useStateRef(0));

    act(() => {
      const [, setState] = result.current;
      setState(1);
      setState(2);
      setState(3);
    });
    
    const [state, , stateRef] = result.current;

    expect(state).toBe(3);
    expect(stateRef.current).toBe(3);
  });

  it('should handle object updates correctly', () => {
    const initialObject = { count: 0, name: 'test' };
    const { result } = renderHook(() => useStateRef(initialObject));
    
    act(() => {
      const [, setState] = result.current;
      setState({ count: 1, name: 'updated' });
    });
    
    const [state, , stateRef] = result.current;
    
    expect(state).toEqual({ count: 1, name: 'updated' });
    expect(stateRef.current).toEqual({ count: 1, name: 'updated' });
  });

  it('should handle function updates with object state', () => {
    const initialObject = { count: 0 };
    const { result } = renderHook(() => useStateRef(initialObject));
    
    act(() => {
      const [, setState] = result.current;
      setState((prev) => ({ ...prev, count: prev.count + 1 }));
    });
    
    const [state, , stateRef] = result.current;
    
    expect(state).toEqual({ count: 1 });
    expect(stateRef.current).toEqual({ count: 1 });
  });

  it('should maintain ref stability across re-renders', () => {
    const { result, rerender } = renderHook(() => useStateRef('test'));
    
    const [, , initialRef] = result.current;

    rerender();
    
    const [, , afterRerenderRef] = result.current;

    expect(initialRef).toBe(afterRerenderRef);
  });

  it('should handle null and undefined values', () => {
    const { result: nullResult } = renderHook(() => useStateRef<string | null>(null));
    const { result: undefinedResult } = renderHook(() => useStateRef<string | undefined>(undefined));
    
    expect(nullResult.current[0]).toBe(null);
    expect(nullResult.current[2].current).toBe(null);
    
    expect(undefinedResult.current[0]).toBe(undefined);
    expect(undefinedResult.current[2].current).toBe(undefined);

    act(() => {
      const [, setState] = nullResult.current;
      setState('not null');
    });
    
    expect(nullResult.current[0]).toBe('not null');
    expect(nullResult.current[2].current).toBe('not null');
  });
});
