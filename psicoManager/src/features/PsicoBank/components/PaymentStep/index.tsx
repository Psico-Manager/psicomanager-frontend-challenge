import { theme } from '@/styles/theme';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useEffect } from 'react';

import { AlertBox } from '@/components/Alert';
import { CheckBox } from '@/components/CheckBox';
import { TextInput } from '@/components/Input';

import { PSICOBANK_STEPS } from '../../constants';
import type { PsicoBankStepData } from '../../types';
import type { PaymentFormValues } from './schema';
import { paymentSchema } from './schema';
import { DescriptionLabel, DescriptionLabelRequired, Divider, FormWrapper, Subtitle } from './styles';

interface PaymentStepProps {
	onSubmit: (data: PsicoBankStepData) => void;
	savedData?: PaymentFormValues;
}

export const PaymentStep: React.FC<PaymentStepProps> = ({ onSubmit, savedData }) => {
	const methods = useForm<PaymentFormValues>({
		resolver: zodResolver(paymentSchema),
		defaultValues: savedData || {
			methods: [],
			fine: false,
			interest: false,
		},
	});

	const { reset } = methods;

	// Reset form quando savedData mudar
	useEffect(() => {
		if (savedData) {
			reset(savedData);
		}
	}, [savedData, reset]);

	const handleSubmit = (data: PaymentFormValues) => {
		onSubmit({
			step: PSICOBANK_STEPS.PAYMENT,
			data,
		});
	};

	const handleError = (_error: any) => {
		toast.error('Os campos obrigatórios não foram preenchidos');
	};

	return (
		<FormProvider {...methods}>
			<form id="psicobank-step-2" onSubmit={methods.handleSubmit(handleSubmit, handleError)}>
				<FormWrapper>
					<Subtitle>Forma de pagamento da cobrança</Subtitle>
					<AlertBox
						description="Escolha quais as opções de pagamento que estarão disponíveis para o seu cliente no link das mensagens de cobrança;"
						color={theme.colors.feedback.information.light}
						textColor={theme.colors.feedback.information.medium}
					/>
					<DescriptionLabel>
						Métodos de pagamento <DescriptionLabelRequired>*</DescriptionLabelRequired>
					</DescriptionLabel>

					<Controller
						name="methods"
						control={methods.control}
						defaultValue={[]}
						render={({ field }) => (
							<>
								<CheckBox
									label="PIX"
									name="pix"
									checked={field.value.includes('pix')}
									onChange={isChecked => {
										const newMethods = isChecked
											? [...field.value, 'pix']
											: field.value.filter((method: string) => method !== 'pix');
										field.onChange(newMethods);
									}}
								/>
								<CheckBox
									label="Cartão de Crédito"
									name="credit-card"
									checked={field.value.includes('credit-card')}
									onChange={isChecked => {
										const newMethods = isChecked
											? [...field.value, 'credit-card']
											: field.value.filter((method: string) => method !== 'credit-card');
										field.onChange(newMethods);
									}}
								/>
								<CheckBox
									label="Cartão de Débito"
									name="debit-card"
									checked={field.value.includes('debit-card')}
									onChange={isChecked => {
										const newMethods = isChecked
											? [...field.value, 'debit-card']
											: field.value.filter((method: string) => method !== 'debit-card');
										field.onChange(newMethods);
									}}
								/>
								<CheckBox
									label="Boleto Bancário"
									name="bank-slip"
									checked={field.value.includes('bank-slip')}
									onChange={isChecked => {
										const newMethods = isChecked
											? [...field.value, 'bank-slip']
											: field.value.filter((method: string) => method !== 'bank-slip');
										field.onChange(newMethods);
									}}
								/>
							</>
						)}
					/>

					<Divider />

					<DescriptionLabel>Configurações adicionais</DescriptionLabel>

					<Controller
						name="fine"
						control={methods.control}
						defaultValue={false}
						render={({ field }) => (
							<CheckBox
								label="Aplicar multa por atraso"
								name="fine"
								checked={field.value}
								onChange={isChecked => field.onChange(isChecked)}
							/>
						)}
					/>

					{methods.watch('fine') && (
						<TextInput
							label="Valor da multa (%)"
							placeholder="Ex: 2"
							name="fineValue"
							type="number"
							interfaceOptions={{ width: '200px' }}
						/>
					)}

					<Controller
						name="interest"
						control={methods.control}
						defaultValue={false}
						render={({ field }) => (
							<CheckBox
								label="Cobrar juros por dia de atraso (valor 1% ao mês)"
								name="interest"
								checked={field.value}
								onChange={isChecked => field.onChange(isChecked)}
							/>
						)}
					/>
				</FormWrapper>
			</form>
		</FormProvider>
	);
};
