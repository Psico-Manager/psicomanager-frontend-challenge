import { IoClose5 } from '@/icons';

import { AlertBox } from '@/components/Alert';
import { Button } from '@/components/Button';
import { DropdownSelect } from '@/components/DropdownSelect';
import { CenteredDialog } from '@/components/Modal';
import type { StepDetails } from '@/components/Stepper';
import { Stepper } from '@/components/Stepper';

import { PSICOBANK_STEPS } from '../../constants';
import { usePsicoBankFlow } from '../../hooks/usePsicoBankFlow';
import type { PsicoBankDialogProps } from '../../types';
import { AccountSetupStep } from '../AccountSetupStep';
import { MessagingStep } from '../MessagingStep';
import { PaymentStep } from '../PaymentStep';
import {
	Buttons,
	CloseIcon,
	Footer,
	FormItem,
	Header,
	ModalContent,
	ModalFooter,
	ModalHeader,
	Subtitle,
	Title,
} from './styles';

export const PsicoBankDialog: React.FC<PsicoBankDialogProps> = ({ isOpen, setIsOpen }) => {
	const { 
		currentStep, 
		stepTitles, 
		handleStepSubmit, 
		handleCancel, 
		handlePreviousStep, 
		getStepData,
		isFirstStep,
		isLastStep 
	} = usePsicoBankFlow();

	const stepperDetails: StepDetails[] = stepTitles.map(title => ({ title }));

	const handleStepComplete = (stepData: any) => {
		const isCompleted = handleStepSubmit(stepData);
		if (isCompleted) {
			setIsOpen(false);
		}
	};

	const handleClose = () => {
		handleCancel();
		setIsOpen(false);
	};

	const handleBack = () => {
		handlePreviousStep();
	};

	const renderCurrentStep = () => {
		switch (currentStep) {
			case PSICOBANK_STEPS.ACCOUNT_SETUP:
				return <AccountSetupStep onSubmit={handleStepComplete} savedData={getStepData(PSICOBANK_STEPS.ACCOUNT_SETUP)} />;
			case PSICOBANK_STEPS.MESSAGING:
				return <MessagingStep onSubmit={handleStepComplete} savedData={getStepData(PSICOBANK_STEPS.MESSAGING)} />;
			case PSICOBANK_STEPS.PAYMENT:
				return <PaymentStep onSubmit={handleStepComplete} savedData={getStepData(PSICOBANK_STEPS.PAYMENT)} />;
			default:
				return null;
		}
	};

	return (
		<CenteredDialog isOpen={isOpen} setIsOpen={setIsOpen}>
			<ModalHeader>
				<Header>
					<Title id="dialog-title">Ativar o PsicoBank</Title>
					<CloseIcon onClick={handleClose} aria-label="Fechar modal do PsicoBank" type="button">
						<IoClose5 aria-hidden="true" />
					</CloseIcon>
				</Header>

				<Stepper
					activeStep={currentStep}
					stepperDetails={stepperDetails}
					aria-label="Progresso da configuração do PsicoBank"
				/>

				<Subtitle id="dialog-description">Preencha os itens a seguir para configurar o PsicoBank</Subtitle>
			</ModalHeader>

			<ModalContent>
				{currentStep === PSICOBANK_STEPS.ACCOUNT_SETUP && (
					<AlertBox
						title="Atenção!!! Verifique atentamente a cada dado preenchido no cadastro de sua conta."
						list={[
							'Caso queira cadastrar uma conta de banco CNPJ, verifique se a sua conta corrente é CNPJ e preencha o CPF correto do responsável da conta.',
							'O preenchimento incorreto das informações pode trazer transtornos no momento da transferência do valor para essa conta corrente.',
							'Se possível preencha com calma para não ocorrer erros.',
						]}
					/>
				)}

				<FormItem>
					<DropdownSelect
						label="Profissional"
						options={[{ value: 'item-1', label: 'Josão Silva' }]}
						defaultValue="item-1"
						interfaceOptions={{ width: '100%' }}
						required
						disabled
					/>
				</FormItem>

				{renderCurrentStep()}
			</ModalContent>

			<ModalFooter>
				<Footer>
					<Buttons>
						{isFirstStep ? (
							<Button
								label="Cancelar"
								theme="tertiary"
								onClick={handleClose}
								aria-label="Cancelar configuração do PsicoBank"
							/>
						) : (
							<Button
								label="Voltar"
								theme="tertiary"
								onClick={handleBack}
								aria-label="Voltar para o passo anterior"
							/>
						)}
						<Button
							label={isLastStep ? "Finalizar" : "Próximo"}
							theme="primary"
							type="submit"
							form={`psicobank-step-${currentStep}`}
							aria-label={isLastStep ? "Finalizar configuração do PsicoBank" : "Avançar para o próximo passo da configuração"}
						/>
					</Buttons>
				</Footer>
			</ModalFooter>
		</CenteredDialog>
	);
};
