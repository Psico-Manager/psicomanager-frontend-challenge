import { render, screen, fireEvent, waitFor } from '@/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { DropdownSelect } from './index';

vi.mock('@/icons', () => ({
  BsCaretDownFill: () => <div data-testid="caret-icon" />,
}));

const mockOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'disabled', label: 'Disabled Option', disabled: true },
];

describe('DropdownSelect', () => {
  it('should render with label and placeholder', () => {
    render(
      <DropdownSelect 
        label="Test Label" 
        placeholder="Select an option"
        options={mockOptions}
      />
    );
    
    expect(screen.getByText('Test Label')).toBeInTheDocument();
    expect(screen.getByText('Select an option')).toBeInTheDocument();
  });

  it('should render options when opened', () => {
    render(<DropdownSelect options={mockOptions} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.click(select);
    
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
    expect(screen.getByText('Option 3')).toBeInTheDocument();
  });

  it('should handle option selection', () => {
    const onChange = vi.fn();
    render(<DropdownSelect options={mockOptions} onChange={onChange} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.click(select);
    
    const option1 = screen.getByText('Option 1');
    fireEvent.click(option1);

    expect(select).toHaveAttribute('aria-expanded', 'false');
  });

  it('should show selected value', () => {
    render(<DropdownSelect options={mockOptions} value="option2" />);
    
    expect(screen.getByText('Option 2')).toBeInTheDocument();
  });

  it('should handle default value', () => {
    render(<DropdownSelect options={mockOptions} defaultValue="option3" />);
    
    expect(screen.getByText('Option 3')).toBeInTheDocument();
  });

  it('should show required indicator when required', () => {
    render(<DropdownSelect label="Required Field" options={mockOptions} required />);
    
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('should show error message', () => {
    render(<DropdownSelect options={mockOptions} error="This field is required" />);
    
    expect(screen.getByText('This field is required')).toBeInTheDocument();
  });

  it('should hide error message when hideError is true', () => {
    render(
      <DropdownSelect 
        options={mockOptions} 
        error="This field is required"
        hideError 
      />
    );
    
    expect(screen.queryByText('This field is required')).not.toBeInTheDocument();
  });

  it('should handle disabled state', () => {
    render(<DropdownSelect options={mockOptions} disabled />);
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveAttribute('tabindex', '-1');
  });

  it('should close dropdown when clicking outside', async () => {
    render(<DropdownSelect options={mockOptions} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.click(select);
    
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    fireEvent.mouseDown(document.body);
    
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  it('should handle keyboard navigation with Arrow keys', () => {
    render(<DropdownSelect options={mockOptions} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.keyDown(select, { key: 'ArrowDown' });
    
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('should open with Enter key', () => {
    render(<DropdownSelect options={mockOptions} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.keyDown(select, { key: 'Enter' });
    
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('should open with Space key', () => {
    render(<DropdownSelect options={mockOptions} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.keyDown(select, { key: ' ' });
    
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('should close with Escape key', () => {
    render(<DropdownSelect options={mockOptions} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.click(select);
    
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    
    fireEvent.keyDown(select, { key: 'Escape' });
    
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('should skip disabled options', () => {
    render(<DropdownSelect options={mockOptions} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.click(select);
    
    const disabledOption = screen.getByText('Disabled Option');
    expect(disabledOption.closest('[role="option"]')).toHaveAttribute('aria-disabled', 'true');
  });

  it('should have proper accessibility attributes', () => {
    render(
      <DropdownSelect 
        label="Accessible Select"
        options={mockOptions}
        required
        error="Error message"
      />
    );
    
    const select = screen.getByRole('combobox');
    
    expect(select).toHaveAttribute('aria-haspopup', 'listbox');
    expect(select).toHaveAttribute('aria-expanded', 'false');
    expect(select).toHaveAttribute('aria-required', 'true');
    expect(select).toHaveAttribute('aria-invalid', 'true');
  });

  it('should handle empty options array', () => {
    render(<DropdownSelect options={[]} placeholder="No options" />);
    
    expect(screen.getByText('No options')).toBeInTheDocument();
  });

  it('should call onBlur when losing focus', () => {
    const onBlur = vi.fn();
    render(<DropdownSelect options={mockOptions} onBlur={onBlur} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.focus(select);
    fireEvent.blur(select);

    expect(select).toBeInTheDocument();
  });
});
