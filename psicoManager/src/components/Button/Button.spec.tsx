import { render, screen, fireEvent } from '@/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { Button } from './index';

vi.mock('react-ripples-continued', () => ({
  Ripples: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

describe('Button', () => {
  it('should render with label', () => {
    render(<Button label="Test Button" />);
    
    expect(screen.getByRole('button', { name: 'Test Button' })).toBeInTheDocument();
  });

  it('should handle click events', () => {
    const handleClick = vi.fn();
    render(<Button label="Click me" onClick={handleClick} />);
    
    fireEvent.click(screen.getByRole('button'));
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should not call onClick when disabled', () => {
    const handleClick = vi.fn();
    render(<Button label="Disabled" onClick={handleClick} disabled />);
    
    fireEvent.click(screen.getByRole('button'));
    
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('should show loading state', () => {
    render(<Button label="Loading" loading />);
    
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('should render with submit type', () => {
    render(<Button label="Submit" type="submit" />);
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'submit');
  });

  it('should render with default button type', () => {
    render(<Button label="Default" />);
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'button');
  });

  it('should support accessibility attributes', () => {
    render(
      <Button 
        label="Accessible Button" 
        aria-label="Custom accessible label"
        aria-describedby="description"
      />
    );
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label', 'Custom accessible label');
    expect(button).toHaveAttribute('aria-describedby', 'description');
  });

  it('should handle disabled state correctly', () => {
    render(<Button label="Disabled" disabled />);
    
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-disabled', 'true');
  });
});
