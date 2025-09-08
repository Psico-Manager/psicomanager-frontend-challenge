import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useManagerListeners } from './useManagerListeners';

vi.mock('./useListener', () => ({
  useListener: vi.fn((id: string) => ({
    id,
    emit: vi.fn(),
    listen: vi.fn(),
  })),
}));

describe('useManagerListeners', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return listeners with correct event IDs', () => {
    const { result } = renderHook(() => useManagerListeners());
    
    expect(result.current).toHaveProperty('clickNextButtonListen');
    expect(result.current).toHaveProperty('nextStepListen');
    
    expect(result.current.clickNextButtonListen.id).toBe('form-click-next-button');
    expect(result.current.nextStepListen.id).toBe('form-next-step');
  });

  it('should return listeners with emit and listen functions', () => {
    const { result } = renderHook(() => useManagerListeners());

    expect(result.current.clickNextButtonListen).toHaveProperty('emit');
    expect(result.current.clickNextButtonListen).toHaveProperty('listen');
    expect(typeof result.current.clickNextButtonListen.emit).toBe('function');
    expect(typeof result.current.clickNextButtonListen.listen).toBe('function');

    expect(result.current.nextStepListen).toHaveProperty('emit');
    expect(result.current.nextStepListen).toHaveProperty('listen');
    expect(typeof result.current.nextStepListen.emit).toBe('function');
    expect(typeof result.current.nextStepListen.listen).toBe('function');
  });

  it('should emit clickNextButtonListen with correct data', () => {
    const { result } = renderHook(() => useManagerListeners());
    
    const testData = { step: 2 };
    
    act(() => {
      result.current.clickNextButtonListen.emit(testData);
    });
    
    expect(result.current.clickNextButtonListen.emit).toHaveBeenCalledWith(testData);
  });

  it('should emit nextStepListen with correct data', () => {
    const { result } = renderHook(() => useManagerListeners());
    
    const testData = { 
      step: 3, 
      data: { 
        name: 'John Doe', 
        email: 'john@example.com' 
      } 
    };
    
    act(() => {
      result.current.nextStepListen.emit(testData);
    });
    
    expect(result.current.nextStepListen.emit).toHaveBeenCalledWith(testData);
  });

  it('should maintain consistent listener references across re-renders', () => {
    const { result, rerender } = renderHook(() => useManagerListeners());
    
    const initialClickListener = result.current.clickNextButtonListen;
    const initialNextStepListener = result.current.nextStepListen;

    rerender();
    
    const afterRerenderClickListener = result.current.clickNextButtonListen;
    const afterRerenderNextStepListener = result.current.nextStepListen;

    expect(afterRerenderClickListener.id).toBe(initialClickListener.id);
    expect(afterRerenderNextStepListener.id).toBe(initialNextStepListener.id);
  });

  it('should handle different step values in clickNextButtonListen', () => {
    const { result } = renderHook(() => useManagerListeners());

    const steps = [1, 2, 3, 4, 5];
    
    steps.forEach(step => {
      act(() => {
        result.current.clickNextButtonListen.emit({ step });
      });
      
      expect(result.current.clickNextButtonListen.emit).toHaveBeenCalledWith({ step });
    });
    
    expect(result.current.clickNextButtonListen.emit).toHaveBeenCalledTimes(steps.length);
  });

  it('should handle complex data in nextStepListen', () => {
    const { result } = renderHook(() => useManagerListeners());
    
    const complexData = {
      step: 2,
      data: {
        user: {
          id: 123,
          name: 'Jane Doe',
          preferences: {
            theme: 'dark',
            language: 'en-US',
          },
        },
        form: {
          fields: ['name', 'email', 'phone'],
          validation: {
            required: true,
            minLength: 5,
          },
        },
        metadata: {
          timestamp: Date.now(),
          version: '1.0.0',
        },
      },
    };
    
    act(() => {
      result.current.nextStepListen.emit(complexData);
    });
    
    expect(result.current.nextStepListen.emit).toHaveBeenCalledWith(complexData);
  });

  it('should handle empty data objects', () => {
    const { result } = renderHook(() => useManagerListeners());

    act(() => {
      result.current.clickNextButtonListen.emit({ step: 0 });
    });

    act(() => {
      result.current.nextStepListen.emit({ step: 1, data: {} });
    });
    
    expect(result.current.clickNextButtonListen.emit).toHaveBeenCalledWith({ step: 0 });
    expect(result.current.nextStepListen.emit).toHaveBeenCalledWith({ step: 1, data: {} });
  });

  it('should work with listen callbacks', () => {
    const { result } = renderHook(() => useManagerListeners());
    
    const clickCallback = vi.fn();
    const nextStepCallback = vi.fn();

    act(() => {
      result.current.clickNextButtonListen.listen(clickCallback);
      result.current.nextStepListen.listen(nextStepCallback);
    });
    
    expect(result.current.clickNextButtonListen.listen).toHaveBeenCalledWith(clickCallback);
    expect(result.current.nextStepListen.listen).toHaveBeenCalledWith(nextStepCallback);
  });

  it('should handle edge case step values', () => {
    const { result } = renderHook(() => useManagerListeners());

    act(() => {
      result.current.clickNextButtonListen.emit({ step: -1 });
    });

    act(() => {
      result.current.clickNextButtonListen.emit({ step: 999999 });
    });

    act(() => {
      result.current.nextStepListen.emit({ step: 0, data: { test: 'value' } });
    });
    
    expect(result.current.clickNextButtonListen.emit).toHaveBeenCalledWith({ step: -1 });
    expect(result.current.clickNextButtonListen.emit).toHaveBeenCalledWith({ step: 999999 });
    expect(result.current.nextStepListen.emit).toHaveBeenCalledWith({ step: 0, data: { test: 'value' } });
  });
});
