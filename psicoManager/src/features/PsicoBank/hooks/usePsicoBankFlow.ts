import { useStateRef } from '@/hooks';
import { toast } from 'react-toastify';

import { PSICOBANK_STEPS, STEP_TITLES } from '../constants';
import type { PsicoBankStepData } from '../types';

export const usePsicoBankFlow = () => {
	const [currentStep, setCurrentStep, currentStepRef] = useStateRef<number>(PSICOBANK_STEPS.ACCOUNT_SETUP);
	const [, setStepsData, stepsDataRef] = useStateRef<PsicoBankStepData[]>([]);

	const stepTitles = STEP_TITLES;
	const totalSteps = stepTitles.length;

	const handleNextStep = () => {
		setCurrentStep(current => current + 1);
	};

	const handlePreviousStep = () => {
		setCurrentStep(current => Math.max(0, current - 1));
	};

	const handleStepSubmit = (stepData: PsicoBankStepData) => {
		// Atualiza ou adiciona dados do step atual
		setStepsData(current => {
			const existingStepIndex = current.findIndex(step => step.step === stepData.step);
			if (existingStepIndex >= 0) {
				// Atualiza step existente
				const updated = [...current];
				updated[existingStepIndex] = stepData;
				return updated;
			} else {
				// Adiciona novo step
				return [...current, stepData];
			}
		});

		if (currentStepRef.current < totalSteps - 1) {
			handleNextStep();
		} else {
			toast.success('PsicoBank ativado!');
			return true; // Indica que o fluxo foi concluído
		}
		return false;
	};

	const handleCancel = () => {
		setCurrentStep(PSICOBANK_STEPS.ACCOUNT_SETUP);
		setStepsData([]);
	};

	const getStepData = (step: number) => {
		return stepsDataRef.current.find(stepData => stepData.step === step)?.data;
	};

	const isFirstStep = currentStep === PSICOBANK_STEPS.ACCOUNT_SETUP;
	const isLastStep = currentStep === totalSteps - 1;

	return {
		currentStep,
		stepsData: stepsDataRef.current,
		stepTitles,
		totalSteps,
		isFirstStep,
		isLastStep,
		handleNextStep,
		handlePreviousStep,
		handleStepSubmit,
		handleCancel,
		getStepData,
	};
};
