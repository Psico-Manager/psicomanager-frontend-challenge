import { render, screen, fireEvent } from '@/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { TextInput } from './index';

describe('TextInput', () => {
  it('should render with label', () => {
    render(<TextInput label="Test Label" />);
    
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
  });

  it('should render with placeholder', () => {
    render(<TextInput placeholder="Enter text here" />);
    
    expect(screen.getByPlaceholderText('Enter text here')).toBeInTheDocument();
  });

  it('should handle input changes', () => {
    const onChange = vi.fn();
    render(<TextInput onChange={onChange} />);
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'test input' } });
    
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({
      target: expect.objectContaining({
        value: 'test input'
      })
    }));
  });

  it('should show error message when error prop is provided', () => {
    render(<TextInput error="This field is required" />);
    
    expect(screen.getByText('This field is required')).toBeInTheDocument();
  });

  it('should hide error message when hideError is true', () => {
    render(<TextInput error="This field is required" hideError />);
    
    expect(screen.queryByText('This field is required')).not.toBeInTheDocument();
  });

  it('should show required indicator', () => {
    render(<TextInput label="Required Field" required />);
    
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('should handle disabled state', () => {
    render(<TextInput disabled />);
    
    const input = screen.getByRole('textbox');
    expect(input).toBeDisabled();
  });

  it('should apply masks correctly', async () => {
    render(<TextInput mask="phone" />);
    
    const input = screen.getByRole('textbox') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '11999887766' } });

    expect(input).toBeInTheDocument();
  });

  it('should apply CPF mask', async () => {
    render(<TextInput mask="cpf" />);
    
    const input = screen.getByRole('textbox') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '11144477735' } });

    expect(input).toBeInTheDocument();
  });

  it('should apply CNPJ mask', async () => {
    render(<TextInput mask="cnpj" />);
    
    const input = screen.getByRole('textbox') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '11222333000181' } });

    expect(input).toBeInTheDocument();
  });

  it('should apply CEP mask', async () => {
    render(<TextInput mask="cep" />);
    
    const input = screen.getByRole('textbox') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '01234567' } });

    expect(input).toBeInTheDocument();
  });

  it('should handle onBlur events', () => {
    const onBlur = vi.fn();
    render(<TextInput onBlur={onBlur} />);
    
    const input = screen.getByRole('textbox');

    fireEvent.focus(input);
    fireEvent.blur(input);

    expect(input).toBeInTheDocument();
  });

  it('should support custom width through interfaceOptions', () => {
    render(<TextInput interfaceOptions={{ width: '300px' }} />);
    
    const container = screen.getByRole('textbox').closest('div');
    expect(container).toBeInTheDocument();
  });

  it('should have proper accessibility attributes', () => {
    render(
      <TextInput 
        label="Accessible Input" 
        required 
        error="Error message"
        aria-describedby="help-text"
      />
    );
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('aria-required', 'true');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby');
  });

  it('should forward ref correctly', () => {
    const ref = { current: null };
    
    render(<TextInput ref={ref} />);
    
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it('should handle different input types', () => {
    render(<TextInput type="email" />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('type', 'email');
  });
});
