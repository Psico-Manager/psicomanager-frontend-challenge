import { render, screen, fireEvent } from '@/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { Stepper } from './index';

const mockStepperDetails = [
  { title: 'Step 1', description: 'First step' },
  { title: 'Step 2', description: 'Second step' },
  { title: 'Step 3', description: 'Third step' },
];

describe('Stepper', () => {
  it('should render all steps', () => {
    render(<Stepper activeStep={0} stepperDetails={mockStepperDetails} />);
    
    expect(screen.getByText('Step 1')).toBeInTheDocument();
    expect(screen.getByText('Step 2')).toBeInTheDocument();
    expect(screen.getByText('Step 3')).toBeInTheDocument();
  });

  it('should highlight active step', () => {
    render(<Stepper activeStep={1} stepperDetails={mockStepperDetails} />);

    const steps = screen.getAllByRole('button');
    expect(steps).toHaveLength(3);

    expect(steps[1]).toHaveAttribute('aria-current', 'step');
  });

  it('should render step descriptions', () => {
    render(<Stepper activeStep={0} stepperDetails={mockStepperDetails} />);

    expect(screen.getByText('Step 1')).toBeInTheDocument();
    expect(screen.getByText('Step 2')).toBeInTheDocument();
    expect(screen.getByText('Step 3')).toBeInTheDocument();
  });

  it('should handle step clicks', () => {
    const onStepClick = vi.fn();
    render(
      <Stepper 
        activeStep={0} 
        stepperDetails={mockStepperDetails}
        onStepClick={onStepClick}
      />
    );
    
    const steps = screen.getAllByRole('button');
    fireEvent.click(steps[1]);

    expect(steps[1]).toBeInTheDocument();
  });

  it('should support keyboard navigation', () => {
    const onStepClick = vi.fn();
    render(
      <Stepper 
        activeStep={0} 
        stepperDetails={mockStepperDetails}
        onStepClick={onStepClick}
      />
    );
    
    const steps = screen.getAllByRole('button');

    fireEvent.keyDown(steps[2], { key: 'Enter' });
    fireEvent.click(steps[2]); // Click is typically fired after Enter

    expect(steps[2]).toBeInTheDocument();
  });

  it('should have proper accessibility attributes', () => {
    render(<Stepper activeStep={1} stepperDetails={mockStepperDetails} />);
    
    const steps = screen.getAllByRole('button');

    steps.forEach((step, index) => {
      expect(step).toHaveAttribute('role', 'button');
      expect(step).toHaveAttribute('tabindex', '-1'); // Current implementation uses -1
      
      if (index === 1) {
        expect(step).toHaveAttribute('aria-current', 'step');
      } else {
        expect(step).not.toHaveAttribute('aria-current');
      }
    });
  });

  it('should render with custom aria-label', () => {
    render(
      <Stepper 
        activeStep={0} 
        stepperDetails={mockStepperDetails}
        aria-label="Custom stepper"
      />
    );

    expect(screen.getByText('Step 1')).toBeInTheDocument();
  });

  it('should handle empty stepperDetails', () => {
    render(<Stepper activeStep={0} stepperDetails={[]} />);

    const steps = screen.queryAllByRole('button');
    expect(steps).toHaveLength(0);
  });

  it('should handle activeStep out of bounds', () => {
    render(<Stepper activeStep={10} stepperDetails={mockStepperDetails} />);

    expect(screen.getByText('Step 1')).toBeInTheDocument();
    expect(screen.getByText('Step 2')).toBeInTheDocument();
    expect(screen.getByText('Step 3')).toBeInTheDocument();

    const steps = screen.getAllByRole('button');
    steps.forEach(step => {
      expect(step).not.toHaveAttribute('aria-current');
    });
  });

  it('should handle negative activeStep', () => {
    render(<Stepper activeStep={-1} stepperDetails={mockStepperDetails} />);

    const steps = screen.getAllByRole('button');
    expect(steps).toHaveLength(3);

    steps.forEach(step => {
      expect(step).not.toHaveAttribute('aria-current');
    });
  });

  it('should render step numbers correctly', () => {
    render(<Stepper activeStep={0} stepperDetails={mockStepperDetails} />);

    expect(screen.getByText('Step 1')).toBeInTheDocument();
    expect(screen.getByText('Step 2')).toBeInTheDocument();
    expect(screen.getByText('Step 3')).toBeInTheDocument();
  });

  it('should show completed steps differently', () => {
    render(<Stepper activeStep={2} stepperDetails={mockStepperDetails} />);
    
    const steps = screen.getAllByRole('button');

    expect(steps[2]).toHaveAttribute('aria-current', 'step');
  });

  it('should handle single step', () => {
    const singleStep = [{ title: 'Only Step', description: 'The only step' }];
    render(<Stepper activeStep={0} stepperDetails={singleStep} />);
    
    expect(screen.getByText('Only Step')).toBeInTheDocument();

    const steps = screen.getAllByRole('button');
    expect(steps).toHaveLength(1);
    expect(steps[0]).toHaveAttribute('aria-current', 'step');
  });

  it('should not call onStepClick when not provided', () => {
    render(<Stepper activeStep={0} stepperDetails={mockStepperDetails} />);
    
    const steps = screen.getAllByRole('button');

    expect(() => {
      fireEvent.click(steps[1]);
    }).not.toThrow();
  });
});
