import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useNavigationItems, type NavigationTab } from './useNavigationItems';

describe('useNavigationItems', () => {
  it('should return an array of navigation items', () => {
    const { result } = renderHook(() => useNavigationItems());
    
    expect(Array.isArray(result.current)).toBe(true);
    expect(result.current.length).toBeGreaterThan(0);
  });

  it('should return navigation items with required properties', () => {
    const { result } = renderHook(() => useNavigationItems());
    const items = result.current;
    
    items.forEach((item: NavigationTab) => {
      expect(item).toHaveProperty('id');
      expect(item).toHaveProperty('name');
      expect(item).toHaveProperty('url');
      expect(typeof item.id).toBe('string');
      expect(typeof item.name).toBe('string');
      expect(typeof item.url).toBe('string');
      expect(item.id.length).toBeGreaterThan(0);
      expect(item.name.length).toBeGreaterThan(0);
      expect(item.url.length).toBeGreaterThan(0);
    });
  });

  it('should include expected navigation items', () => {
    const { result } = renderHook(() => useNavigationItems());
    const items = result.current;
    
    const expectedItems = [
      'dashboard',
      'customers', 
      'agenda',
      'financial',
      'transactions',
      'marketing',
      'settings',
      'my-clinic'
    ];
    
    expectedItems.forEach(expectedId => {
      const item = items.find(item => item.id === expectedId);
      expect(item).toBeDefined();
    });
  });

  it('should have unique ids for all navigation items', () => {
    const { result } = renderHook(() => useNavigationItems());
    const items = result.current;
    
    const ids = items.map(item => item.id);
    const uniqueIds = new Set(ids);
    
    expect(ids.length).toBe(uniqueIds.size);
  });

  it('should have valid URL paths', () => {
    const { result } = renderHook(() => useNavigationItems());
    const items = result.current;
    
    items.forEach(item => {
      expect(item.url).toMatch(/^\/[a-z-]+$/);
    });
  });

  it('should include icons for all items', () => {
    const { result } = renderHook(() => useNavigationItems());
    const items = result.current;
    
    items.forEach(item => {
      expect(item.icon).toBeDefined();
      expect(typeof item.icon).toBe('function'); // React component
    });
  });

  it('should return the same reference on multiple calls (memoization)', () => {
    const { result, rerender } = renderHook(() => useNavigationItems());
    
    const firstCall = result.current;

    rerender();
    
    const secondCall = result.current;

    expect(firstCall).toBe(secondCall);
  });

  it('should contain specific navigation items with correct properties', () => {
    const { result } = renderHook(() => useNavigationItems());
    const items = result.current;

    const dashboard = items.find(item => item.id === 'dashboard');
    expect(dashboard).toEqual({
      id: 'dashboard',
      name: 'Painel',
      url: '/dashboard',
      icon: expect.any(Function)
    });
    
    const financial = items.find(item => item.id === 'financial');
    expect(financial).toEqual({
      id: 'financial',
      name: 'Financeiro',
      url: '/financial',
      icon: expect.any(Function)
    });
    
    const customers = items.find(item => item.id === 'customers');
    expect(customers).toEqual({
      id: 'customers',
      name: 'Clientes',
      url: '/customers',
      icon: expect.any(Function)
    });
  });

  it('should maintain consistent order across calls', () => {
    const { result: firstResult } = renderHook(() => useNavigationItems());
    const { result: secondResult } = renderHook(() => useNavigationItems());
    
    const firstIds = firstResult.current.map(item => item.id);
    const secondIds = secondResult.current.map(item => item.id);
    
    expect(firstIds).toEqual(secondIds);
  });
});
