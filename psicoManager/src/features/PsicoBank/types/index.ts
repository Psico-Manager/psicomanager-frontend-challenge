import type { AccountSetupFormValues } from '../components/AccountSetupStep/schema';
import type { DYNAMIC_MARK_OPTIONS, PSICOBANK_STEPS } from '../constants';

export type PsicoBankStep = (typeof PSICOBANK_STEPS)[keyof typeof PSICOBANK_STEPS];

export type DynamicMarkOption = (typeof DYNAMIC_MARK_OPTIONS)[keyof typeof DYNAMIC_MARK_OPTIONS];

export type { AccountSetupFormValues };

export type PsicoBankFormData = AccountSetupFormValues | MessagingFormValues | PaymentFormValues;

export interface PsicoBankStepData {
	step: PsicoBankStep;
	data: PsicoBankFormData;
}

export interface MessagingFormValues {
	message: string;
}

export interface PaymentFormValues {
	methods: string[];
	fine?: boolean;
	fineValue?: number;
	interest?: boolean;
}

export interface PsicoBankDialogProps {
	isOpen: boolean;
	setIsOpen: (open: boolean) => void;
}
