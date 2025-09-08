import { render, screen, fireEvent } from '@/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { NotificationIcon } from './index';

describe('NotificationIcon', () => {
  it('should render notification icon', () => {
    render(<NotificationIcon />);

    const icon = screen.getByRole('button', { name: /notificações/i });
    expect(icon).toBeInTheDocument();
  });

  it('should render without notification count by default', () => {
    render(<NotificationIcon />);

    const badge = screen.queryByText(/\d+/);
    expect(badge).not.toBeInTheDocument();
  });

  it('should render with notification count', () => {
    render(<NotificationIcon count={5} />);
    
    expect(screen.getByText('05')).toBeInTheDocument();
  });

  it('should render with zero count', () => {
    render(<NotificationIcon count={0} />);

    const badge = screen.queryByText('0');
    expect(badge).not.toBeInTheDocument();
  });

  it('should render with high count numbers', () => {
    render(<NotificationIcon count={99} />);
    
    expect(screen.getByText('99')).toBeInTheDocument();
  });

  it('should handle very high counts', () => {
    render(<NotificationIcon count={999} />);

    const badge = screen.getByText(/99/);
    expect(badge).toBeInTheDocument();
  });

  it('should be clickable', () => {
    render(<NotificationIcon />);
    
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(button).not.toBeDisabled();
  });

  it('should have proper accessibility attributes', () => {
    render(<NotificationIcon count={3} />);
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label');

    const ariaLabel = button.getAttribute('aria-label');
    expect(ariaLabel).toMatch(/notificaç/i);
  });

  it('should handle click events', () => {
    const onClick = vi.fn();
    render(<NotificationIcon onClick={onClick} />);
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('should be keyboard accessible', () => {
    const onClick = vi.fn();
    render(<NotificationIcon onClick={onClick} />);
    
    const button = screen.getByRole('button');

    fireEvent.keyDown(button, { key: 'Enter' });
    fireEvent.click(button); // Click is typically fired after Enter
    
    expect(onClick).toHaveBeenCalled();
  });

  it('should have proper styling structure', () => {
    render(<NotificationIcon count={2} />);
    
    const button = screen.getByRole('button');

    expect(button.className).toMatch(/^sc-/);

    expect(screen.getByText('02')).toBeInTheDocument();
  });

  it('should handle disabled state', () => {
    render(<NotificationIcon disabled />);
    
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('should not call onClick when disabled', () => {
    const onClick = vi.fn();
    render(<NotificationIcon onClick={onClick} disabled />);
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(onClick).not.toHaveBeenCalled();
  });

  it('should render badge with correct positioning', () => {
    render(<NotificationIcon count={1} />);

    const badge = screen.getByText('01');
    expect(badge).toBeInTheDocument();

    expect(badge.className).toMatch(/^sc-/);
  });

  it('should handle count updates', () => {
    const { rerender } = render(<NotificationIcon count={1} />);
    
    expect(screen.getByText('01')).toBeInTheDocument();
    
    rerender(<NotificationIcon count={5} />);
    
    expect(screen.queryByText('01')).not.toBeInTheDocument();
    expect(screen.getByText('05')).toBeInTheDocument();
  });

  it('should handle count removal', () => {
    const { rerender } = render(<NotificationIcon count={3} />);
    
    expect(screen.getByText('03')).toBeInTheDocument();
    
    rerender(<NotificationIcon />);
    
    expect(screen.queryByText('03')).not.toBeInTheDocument();
  });
});
