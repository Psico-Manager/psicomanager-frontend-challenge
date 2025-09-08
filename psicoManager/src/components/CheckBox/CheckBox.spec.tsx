import { render, screen, fireEvent } from '@/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { CheckBox } from './index';

describe('CheckBox', () => {
  it('should render with label', () => {
    render(<CheckBox name="test" label="Accept terms" />);
    
    expect(screen.getByLabelText('Accept terms')).toBeInTheDocument();
  });

  it('should handle checked state', () => {
    render(<CheckBox name="test" label="Test checkbox" checked />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('should handle unchecked state', () => {
    render(<CheckBox name="test" label="Test checkbox" checked={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('should handle onChange events', () => {
    const onChange = vi.fn();
    render(<CheckBox name="test" label="Test checkbox" onChange={onChange} />);
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('should handle disabled state', () => {
    render(<CheckBox name="test" label="Disabled checkbox" disabled />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeDisabled();
  });

  it('should respect disabled state', () => {
    render(<CheckBox name="test" label="Disabled checkbox" disabled />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeDisabled();
  });

  it('should have proper accessibility attributes when required', () => {
    render(<CheckBox name="test" label="Required checkbox" required />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('aria-required', 'true');
  });

  it('should have proper accessibility attributes', () => {
    render(
      <CheckBox 
        name="test"
        label="Accessible checkbox" 
        required 
        aria-describedby="help-text"
      />
    );
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('aria-required', 'true');
    expect(checkbox).toHaveAttribute('aria-describedby', 'help-text');
  });

  it('should handle checked state properly', () => {
    render(<CheckBox name="test" label="Checked checkbox" checked />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('should support custom name attribute', () => {
    render(<CheckBox label="Named checkbox" name="agreement" />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('name', 'agreement');
  });

  it('should not have value attribute by default', () => {
    render(<CheckBox name="test" label="Test checkbox" />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toHaveAttribute('value');
  });

  it('should toggle state when clicked', () => {
    render(<CheckBox name="test" label="Toggle checkbox" />);
    
    const checkbox = screen.getByRole('checkbox');

    expect(checkbox).not.toBeChecked();

    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();

    fireEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it('should trigger onChange on click', () => {
    const onChange = vi.fn();
    render(<CheckBox name="test" label="Clickable checkbox" onChange={onChange} />);
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('should forward ref correctly', () => {
    let refElement: HTMLInputElement | null = null;
    const ref = (element: HTMLInputElement | null) => {
      refElement = element;
    };
    
    render(<CheckBox ref={ref} name="test" label="Ref checkbox" />);
    
    expect(refElement).toBeInstanceOf(HTMLInputElement);
  });
});
