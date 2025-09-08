import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { toast } from 'react-toastify';
import { usePsicoBankFlow } from './usePsicoBankFlow';
import { PSICOBANK_STEPS, STEP_TITLES } from '../constants';
import type { PsicoBankStepData } from '../types';

vi.mock('react-toastify', () => ({
  toast: {
    success: vi.fn(),
  },
}));

const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

describe('usePsicoBankFlow', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    consoleSpy.mockClear();
  });

  it('should initialize with correct default values', () => {
    const { result } = renderHook(() => usePsicoBankFlow());
    
    expect(result.current.currentStep).toBe(PSICOBANK_STEPS.ACCOUNT_SETUP);
    expect(result.current.stepsData).toEqual([]);
    expect(result.current.stepTitles).toEqual(STEP_TITLES);
    expect(result.current.totalSteps).toBe(STEP_TITLES.length);
    expect(result.current.isFirstStep).toBe(true);
    expect(result.current.isLastStep).toBe(false);
  });

  it('should provide all required methods', () => {
    const { result } = renderHook(() => usePsicoBankFlow());
    
    expect(typeof result.current.handleNextStep).toBe('function');
    expect(typeof result.current.handlePreviousStep).toBe('function');
    expect(typeof result.current.handleStepSubmit).toBe('function');
    expect(typeof result.current.handleCancel).toBe('function');
  });

  it('should advance to next step when handleNextStep is called', () => {
    const { result } = renderHook(() => usePsicoBankFlow());
    
    act(() => {
      result.current.handleNextStep();
    });
    
    expect(result.current.currentStep).toBe(PSICOBANK_STEPS.MESSAGING);
    expect(result.current.isFirstStep).toBe(false);
  });

  it('should go back to previous step when handlePreviousStep is called', () => {
    const { result } = renderHook(() => usePsicoBankFlow());

    act(() => {
      result.current.handleNextStep();
    });
    
    expect(result.current.currentStep).toBe(PSICOBANK_STEPS.MESSAGING);

    act(() => {
      result.current.handlePreviousStep();
    });
    
    expect(result.current.currentStep).toBe(PSICOBANK_STEPS.ACCOUNT_SETUP);
    expect(result.current.isFirstStep).toBe(true);
  });

  it('should not go below step 0 when handlePreviousStep is called', () => {
    const { result } = renderHook(() => usePsicoBankFlow());

    act(() => {
      result.current.handlePreviousStep();
    });
    
    expect(result.current.currentStep).toBe(PSICOBANK_STEPS.ACCOUNT_SETUP);
    expect(result.current.isFirstStep).toBe(true);
  });

  it('should handle step submission and advance to next step', () => {
    const { result } = renderHook(() => usePsicoBankFlow());
    
    const stepData: PsicoBankStepData = {
      step: PSICOBANK_STEPS.ACCOUNT_SETUP,
      data: {
        accountBank: 'test-bank',
        typeOfPerson: 'pessoa-fisica',
        accountType: 'corrente',
        accountAgency: '1234',
        accountWithDigit: '12345-6',
        cpf: '123.456.789-01',
        fullName: 'Test User',
        phone: '(11) 99999-9999',
        zipCode: '01234-567',
        stateCity: 'SP',
        city: 'São Paulo',
        address: 'Test Street',
        addressNumber: '123',
      },
    };
    
    act(() => {
      const result_value = result.current.handleStepSubmit(stepData);
      expect(result_value).toBe(false); // Should return false for non-final steps
    });
    
    expect(result.current.currentStep).toBe(PSICOBANK_STEPS.MESSAGING);
    expect(result.current.stepsData).toEqual([stepData]);
  });

  it('should complete flow and show success message on last step submission', () => {
    const { result } = renderHook(() => usePsicoBankFlow());

    act(() => {
      result.current.handleNextStep(); // Go to MESSAGING
      result.current.handleNextStep(); // Go to PAYMENT
    });
    
    expect(result.current.currentStep).toBe(PSICOBANK_STEPS.PAYMENT);
    expect(result.current.isLastStep).toBe(true);
    
    const stepData: PsicoBankStepData = {
      step: PSICOBANK_STEPS.PAYMENT,
      data: {
        methods: ['pix', 'boleto'],
        fine: true,
        fineValue: 10,
        interest: false,
      },
    };
    
    act(() => {
      const result_value = result.current.handleStepSubmit(stepData);
      expect(result_value).toBe(true); // Should return true for final step
    });

    expect(toast.success).toHaveBeenCalledWith('PsicoBank ativado!');
  });

  it('should accumulate step data correctly', () => {
    const { result } = renderHook(() => usePsicoBankFlow());
    
    const stepData1: PsicoBankStepData = {
      step: PSICOBANK_STEPS.ACCOUNT_SETUP,
      data: {
        accountBank: 'bank1',
        typeOfPerson: 'pessoa-fisica',
        accountType: 'corrente',
        accountAgency: '1234',
        accountWithDigit: '12345-6',
        cpf: '123.456.789-01',
        fullName: 'User 1',
        phone: '(11) 11111-1111',
        zipCode: '01234-567',
        stateCity: 'SP',
        city: 'São Paulo',
        address: 'Street 1',
        addressNumber: '123',
      },
    };
    
    const stepData2: PsicoBankStepData = {
      step: PSICOBANK_STEPS.MESSAGING,
      data: {
        message: 'Test message',
      },
    };
    
    act(() => {
      result.current.handleStepSubmit(stepData1);
    });
    
    act(() => {
      result.current.handleStepSubmit(stepData2);
    });
    
    expect(result.current.stepsData).toEqual([stepData1, stepData2]);
  });

  it('should reset flow when handleCancel is called', () => {
    const { result } = renderHook(() => usePsicoBankFlow());

    const stepData: PsicoBankStepData = {
      step: PSICOBANK_STEPS.ACCOUNT_SETUP,
      data: {
        accountBank: 'test-bank',
        typeOfPerson: 'pessoa-fisica',
        accountType: 'corrente',
        accountAgency: '1234',
        accountWithDigit: '12345-6',
        cpf: '123.456.789-01',
        fullName: 'Test User',
        phone: '(11) 99999-9999',
        zipCode: '01234-567',
        stateCity: 'SP',
        city: 'São Paulo',
        address: 'Test Street',
        addressNumber: '123',
      },
    };
    
    act(() => {
      result.current.handleStepSubmit(stepData);
    });
    
    expect(result.current.currentStep).toBe(PSICOBANK_STEPS.MESSAGING);
    expect(result.current.stepsData).toHaveLength(1);

    act(() => {
      result.current.handleCancel();
    });
    
    expect(result.current.currentStep).toBe(PSICOBANK_STEPS.ACCOUNT_SETUP);
    expect(result.current.stepsData).toEqual([]);
    expect(result.current.isFirstStep).toBe(true);
    expect(result.current.isLastStep).toBe(false);
  });

  it('should correctly identify first and last steps', () => {
    const { result } = renderHook(() => usePsicoBankFlow());

    expect(result.current.isFirstStep).toBe(true);
    expect(result.current.isLastStep).toBe(false);

    act(() => {
      result.current.handleNextStep();
    });
    
    expect(result.current.isFirstStep).toBe(false);
    expect(result.current.isLastStep).toBe(false);

    act(() => {
      result.current.handleNextStep();
    });
    
    expect(result.current.isFirstStep).toBe(false);
    expect(result.current.isLastStep).toBe(true);
  });

  it('should handle empty step data submission', () => {
    const { result } = renderHook(() => usePsicoBankFlow());
    
    const emptyStepData: PsicoBankStepData = {
      step: PSICOBANK_STEPS.ACCOUNT_SETUP,
      data: {} as any, // Empty data
    };
    
    act(() => {
      result.current.handleStepSubmit(emptyStepData);
    });
    
    expect(result.current.stepsData).toEqual([emptyStepData]);
    expect(result.current.currentStep).toBe(PSICOBANK_STEPS.MESSAGING);
  });

  it('should handle multiple rapid step submissions', () => {
    const { result } = renderHook(() => usePsicoBankFlow());
    
    const stepData1: PsicoBankStepData = {
      step: PSICOBANK_STEPS.ACCOUNT_SETUP,
      data: { test: 'data1' } as any,
    };
    
    const stepData2: PsicoBankStepData = {
      step: PSICOBANK_STEPS.MESSAGING,
      data: { test: 'data2' } as any,
    };
    
    const stepData3: PsicoBankStepData = {
      step: PSICOBANK_STEPS.PAYMENT,
      data: { test: 'data3' } as any,
    };
    
    act(() => {
      result.current.handleStepSubmit(stepData1);
      result.current.handleStepSubmit(stepData2);
      const isCompleted = result.current.handleStepSubmit(stepData3);
      
      expect(isCompleted).toBe(true);
    });
    
    expect(result.current.stepsData).toEqual([stepData1, stepData2, stepData3]);
    expect(toast.success).toHaveBeenCalledWith('PsicoBank ativado!');
  });

  it('should maintain step titles and total steps consistently', () => {
    const { result } = renderHook(() => usePsicoBankFlow());
    
    expect(result.current.stepTitles).toBe(STEP_TITLES);
    expect(result.current.totalSteps).toBe(3);

    act(() => {
      result.current.handleNextStep();
    });
    
    expect(result.current.stepTitles).toBe(STEP_TITLES);
    expect(result.current.totalSteps).toBe(3);
  });
});
