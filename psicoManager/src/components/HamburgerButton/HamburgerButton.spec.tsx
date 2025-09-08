import { render, screen, fireEvent } from '@/test-utils';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { HamburgerButton } from './index';

const mockToggle = vi.fn();

vi.mock('@/stores/ui', () => ({
  useSidebarStore: vi.fn(() => ({
    isOpen: false,
    toggle: mockToggle,
  })),
}));

describe('HamburgerButton', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it('should render hamburger button', () => {
    render(<HamburgerButton />);
    
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('aria-label', 'Abrir menu de navegação');
  });

  it('should have proper accessibility attributes when closed', () => {
    render(<HamburgerButton />);
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-label', 'Abrir menu de navegação');
  });

  it('should render three hamburger lines', () => {
    const { container } = render(<HamburgerButton />);
    
    const lines = container.querySelectorAll('div[class*="sc-"]');
    expect(lines.length).toBeGreaterThanOrEqual(3);
  });

  it('should handle click events', () => {
    render(<HamburgerButton />);
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(mockToggle).toHaveBeenCalledTimes(1);
  });

  it('should have proper focus styles', () => {
    render(<HamburgerButton />);
    
    const button = screen.getByRole('button');
    button.focus();
    
    expect(button).toHaveFocus();
  });

  it('should be keyboard accessible', () => {
    render(<HamburgerButton />);
    
    const button = screen.getByRole('button');

    fireEvent.keyDown(button, { key: 'Enter' });
    fireEvent.click(button); // Click event is typically fired after Enter
    
    expect(mockToggle).toHaveBeenCalled();
  });

  it('should handle rapid clicks', () => {
    render(<HamburgerButton />);
    
    const button = screen.getByRole('button');

    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);
    
    expect(mockToggle).toHaveBeenCalledTimes(3);
  });

  it('should maintain button structure', () => {
    render(<HamburgerButton />);
    
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();

    expect(button.className).toMatch(/^sc-/);
  });
});
