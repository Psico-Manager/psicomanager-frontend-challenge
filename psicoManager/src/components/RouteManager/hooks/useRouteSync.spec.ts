import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useRouteSync } from './useRouteSync';
import type { RouteManagerRouteProps } from '../Route';

vi.mock('@/hooks', () => ({
  useNavigationItems: vi.fn(() => [
    { id: 'dashboard', name: 'Dashboard', url: '/dashboard' },
    { id: 'users', name: 'Users', url: '/users' },
  ]),
}));

vi.mock('@/stores/router', () => ({
  useRouterStore: vi.fn(() => ({
    setTitle: vi.fn(),
    setHasNavbar: vi.fn(),
    setHasSidebarLeft: vi.fn(),
    setNavigationPath: vi.fn(),
    setLocation: vi.fn(),
    setParams: vi.fn(),
    setSearchParams: vi.fn(),
  })),
}));

vi.mock('@/stores/ui', () => ({
  useUIStore: vi.fn(() => ({
    setNavigationItems: vi.fn(),
  })),
}));

vi.mock('react-router-dom', () => ({
  useLocation: vi.fn(() => ({
    pathname: '/test-path',
    search: '?param=value',
    hash: '',
    state: null,
    key: 'test-key',
  })),
  useParams: vi.fn(() => ({ id: '123' })),
  useSearchParams: vi.fn(() => [new URLSearchParams('?param=value')]),
}));

import { useNavigationItems } from '@/hooks';
import { useRouterStore } from '@/stores/router';
import { useUIStore } from '@/stores/ui';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';

describe('useRouteSync', () => {
  let mockRouterStore: any;
  let mockUIStore: any;
  let mockLocation: any;
  let mockParams: any;
  let mockSearchParams: any;
  let mockNavigationItems: any;

  beforeEach(() => {
    vi.clearAllMocks();
    
    mockRouterStore = {
      setTitle: vi.fn(),
      setHasNavbar: vi.fn(),
      setHasSidebarLeft: vi.fn(),
      setNavigationPath: vi.fn(),
      setLocation: vi.fn(),
      setParams: vi.fn(),
      setSearchParams: vi.fn(),
    };
    
    mockUIStore = {
      setNavigationItems: vi.fn(),
    };
    
    mockLocation = {
      pathname: '/test-path',
      search: '?param=value',
      hash: '',
      state: null,
      key: 'test-key',
    };
    
    mockParams = { id: '123' };
    mockSearchParams = new URLSearchParams('?param=value');
    mockNavigationItems = [
      { id: 'dashboard', name: 'Dashboard', url: '/dashboard' },
      { id: 'users', name: 'Users', url: '/users' },
    ];
    
    (useRouterStore as any).mockReturnValue(mockRouterStore);
    (useUIStore as any).mockReturnValue(mockUIStore);
    (useLocation as any).mockReturnValue(mockLocation);
    (useParams as any).mockReturnValue(mockParams);
    (useSearchParams as any).mockReturnValue([mockSearchParams]);
    (useNavigationItems as any).mockReturnValue(mockNavigationItems);
  });

  it('should sync route configuration on mount', () => {
    const props: RouteManagerRouteProps = {
      title: 'Test Page',
      hasNavbar: true,
      hasSidebarLeft: true,
      navigationPath: ['home', 'test'],
    };

    renderHook(() => useRouteSync(props));

    expect(mockRouterStore.setTitle).toHaveBeenCalledWith('Test Page');
    expect(mockRouterStore.setHasNavbar).toHaveBeenCalledWith(true);
    expect(mockRouterStore.setHasSidebarLeft).toHaveBeenCalledWith(true);
    expect(mockRouterStore.setNavigationPath).toHaveBeenCalledWith(['home', 'test']);
  });

  it('should sync route configuration with default values', () => {
    const props: RouteManagerRouteProps = {};

    renderHook(() => useRouteSync(props));

    expect(mockRouterStore.setTitle).toHaveBeenCalledWith('');
    expect(mockRouterStore.setHasNavbar).toHaveBeenCalledWith(false);
    expect(mockRouterStore.setHasSidebarLeft).toHaveBeenCalledWith(false);
    expect(mockRouterStore.setNavigationPath).toHaveBeenCalledWith([]);
  });

  it('should sync navigation data on mount', () => {
    const props: RouteManagerRouteProps = {};

    renderHook(() => useRouteSync(props));

    expect(mockRouterStore.setLocation).toHaveBeenCalledWith(mockLocation);
    expect(mockRouterStore.setParams).toHaveBeenCalledWith(mockParams);
    expect(mockRouterStore.setSearchParams).toHaveBeenCalledWith(mockSearchParams);
    expect(mockUIStore.setNavigationItems).toHaveBeenCalledWith(mockNavigationItems);
  });

  it('should update route configuration when props change', () => {
    const initialProps: RouteManagerRouteProps = {
      title: 'Initial Title',
      hasNavbar: false,
    };

    const { rerender } = renderHook(
      ({ props }) => useRouteSync(props),
      { initialProps: { props: initialProps } }
    );

    expect(mockRouterStore.setTitle).toHaveBeenCalledWith('Initial Title');
    expect(mockRouterStore.setHasNavbar).toHaveBeenCalledWith(false);

    vi.clearAllMocks();

    const updatedProps: RouteManagerRouteProps = {
      title: 'Updated Title',
      hasNavbar: true,
      hasSidebarLeft: true,
    };

    rerender({ props: updatedProps });

    expect(mockRouterStore.setTitle).toHaveBeenCalledWith('Updated Title');
    expect(mockRouterStore.setHasNavbar).toHaveBeenCalledWith(true);
    expect(mockRouterStore.setHasSidebarLeft).toHaveBeenCalledWith(true);
  });

  it('should update navigation data when location changes', () => {
    const props: RouteManagerRouteProps = {};

    const { rerender } = renderHook(() => useRouteSync(props));

    vi.clearAllMocks();

    const newLocation = {
      pathname: '/new-path',
      search: '?newParam=newValue',
      hash: '#section',
      state: { test: true },
      key: 'new-key',
    };

    (useLocation as any).mockReturnValue(newLocation);

    rerender();

    expect(mockRouterStore.setLocation).toHaveBeenCalledWith(newLocation);
  });

  it('should update navigation data when params change', () => {
    const props: RouteManagerRouteProps = {};

    const { rerender } = renderHook(() => useRouteSync(props));

    vi.clearAllMocks();

    const newParams = { id: '456', category: 'test' };
    (useParams as any).mockReturnValue(newParams);

    rerender();

    expect(mockRouterStore.setParams).toHaveBeenCalledWith(newParams);
  });

  it('should update navigation data when search params change', () => {
    const props: RouteManagerRouteProps = {};

    const { rerender } = renderHook(() => useRouteSync(props));

    vi.clearAllMocks();

    const newSearchParams = new URLSearchParams('?newParam=newValue&other=test');
    (useSearchParams as any).mockReturnValue([newSearchParams]);

    rerender();

    expect(mockRouterStore.setSearchParams).toHaveBeenCalledWith(newSearchParams);
  });

  it('should update navigation items when they change', () => {
    const props: RouteManagerRouteProps = {};

    const { rerender } = renderHook(() => useRouteSync(props));

    vi.clearAllMocks();

    const newNavigationItems = [
      { id: 'home', name: 'Home', url: '/' },
      { id: 'about', name: 'About', url: '/about' },
    ];
    (useNavigationItems as any).mockReturnValue(newNavigationItems);

    rerender();

    expect(mockUIStore.setNavigationItems).toHaveBeenCalledWith(newNavigationItems);
  });

  it('should handle undefined optional props gracefully', () => {
    const props: RouteManagerRouteProps = {
      title: undefined,
      hasNavbar: undefined,
      hasSidebarLeft: undefined,
      navigationPath: undefined,
    };

    renderHook(() => useRouteSync(props));

    expect(mockRouterStore.setTitle).toHaveBeenCalledWith('');
    expect(mockRouterStore.setHasNavbar).toHaveBeenCalledWith(false);
    expect(mockRouterStore.setHasSidebarLeft).toHaveBeenCalledWith(false);
    expect(mockRouterStore.setNavigationPath).toHaveBeenCalledWith([]);
  });

  it('should not cause infinite re-renders', () => {
    const props: RouteManagerRouteProps = {
      title: 'Stable Title',
      hasNavbar: true,
    };

    renderHook(() => useRouteSync(props));

    expect(mockRouterStore.setTitle).toHaveBeenCalledTimes(1);
    expect(mockRouterStore.setHasNavbar).toHaveBeenCalledTimes(1);
    expect(mockRouterStore.setLocation).toHaveBeenCalledTimes(1);
    expect(mockUIStore.setNavigationItems).toHaveBeenCalledTimes(1);
  });
});
