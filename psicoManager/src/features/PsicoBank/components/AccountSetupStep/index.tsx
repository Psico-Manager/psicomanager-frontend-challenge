import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm, Controller } from 'react-hook-form';
import { useEffect } from 'react';

import { DropdownSelect } from '@/components/DropdownSelect';
import { TextInput } from '@/components/Input';

import { PSICOBANK_STEPS } from '../../constants';
import type { PsicoBankStepData } from '../../types';
import type { AccountSetupFormValues } from './schema';
import { accountSetupSchema } from './schema';
import { FormItem, FormWrapper } from './styles';

interface AccountSetupStepProps {
	onSubmit: (data: PsicoBankStepData) => void;
	savedData?: AccountSetupFormValues;
}

export const AccountSetupStep: React.FC<AccountSetupStepProps> = ({ onSubmit, savedData }) => {
	const methods = useForm<AccountSetupFormValues>({
		resolver: zodResolver(accountSetupSchema),
		defaultValues: savedData,
	});

	const { watch, reset } = methods;
	const typeOfPerson = watch('typeOfPerson');

	// Reset form quando savedData mudar
	useEffect(() => {
		if (savedData) {
			reset(savedData);
		}
	}, [savedData, reset]);

	const handleSubmit = (data: AccountSetupFormValues) => {
		onSubmit({
			step: PSICOBANK_STEPS.ACCOUNT_SETUP,
			data,
		});
	};

	return (
		<FormProvider {...methods}>
			<FormWrapper id="psicobank-step-0" onSubmit={methods.handleSubmit(handleSubmit)}>
				<FormItem>
					<Controller
						name="accountBank"
						control={methods.control}
						render={({ field }) => (
							<DropdownSelect
								label="Banco"
								placeholder="Selecione"
								options={[
									{ value: 'banco-do-Brasil', label: 'Banco do Brasil' },
									{ value: 'bradesco', label: 'Bradesco' },
									{ value: 'caixa-economica', label: 'Caixa Econômica' },
									{ value: 'itau', label: 'Itaú' },
									{ value: 'inter', label: 'Inter' },
									{ value: 'santander', label: 'Santander' },
								]}
								name={field.name}
								value={field.value}
								onChange={field.onChange}
								onBlur={field.onBlur}
								interfaceOptions={{ width: '100%' }}
								required
							/>
						)}
					/>
				</FormItem>

				<FormItem>
					<Controller
						name="typeOfPerson"
						control={methods.control}
						render={({ field }) => (
							<DropdownSelect
								label="Tipo de pessoa"
								placeholder="Selecione"
								options={[
									{ value: 'pessoa-fisica', label: 'Pessoa Física' },
									{ value: 'pessoa-juridica', label: 'Pessoa Jurídica' },
								]}
								name={field.name}
								value={field.value}
								onChange={field.onChange}
								onBlur={field.onBlur}
								interfaceOptions={{ width: '100%' }}
								required
							/>
						)}
					/>
				</FormItem>

				<FormItem>
					<TextInput
						label="Agência"
						placeholder="Ex: 1234"
						name="accountAgency"
						interfaceOptions={{ width: '50%' }}
						required
					/>
					<Controller
						name="accountType"
						control={methods.control}
						render={({ field }) => (
							<DropdownSelect
								label="Tipo de conta"
								placeholder="Selecione"
								options={[
									{ value: 'corrente', label: 'Conta Corrente' },
									{ value: 'poupanca', label: 'Conta Poupança' },
								]}
								name={field.name}
								value={field.value}
								onChange={field.onChange}
								onBlur={field.onBlur}
								interfaceOptions={{ width: '50%' }}
								required
							/>
						)}
					/>
				</FormItem>

				<FormItem>
					<TextInput
						label="Conta com dígito"
						placeholder="Ex: 12345-6"
						name="accountWithDigit"
						interfaceOptions={{ width: '100%' }}
						required
					/>
				</FormItem>

				{typeOfPerson === 'pessoa-fisica' && (
					<>
						<FormItem>
							<TextInput
								label="CPF"
								placeholder="000.000.000-00"
								name="cpf"
								mask="999.999.999-99"
								interfaceOptions={{ width: '50%' }}
								required
							/>
							<TextInput
								label="Nome completo"
								placeholder="Digite seu nome completo"
								name="fullName"
								interfaceOptions={{ width: '50%' }}
								required
							/>
						</FormItem>
					</>
				)}

				{typeOfPerson === 'pessoa-juridica' && (
					<>
						<FormItem>
							<TextInput
								label="CNPJ"
								placeholder="00.000.000/0000-00"
								name="cnpj"
								mask="99.999.999/9999-99"
								interfaceOptions={{ width: '50%' }}
								required
							/>
							<TextInput
								label="Razão social"
								placeholder="Digite a razão social"
								name="razaoSocial"
								interfaceOptions={{ width: '50%' }}
								required
							/>
						</FormItem>
						<FormItem>
							<TextInput
								label="Nome do responsável"
								placeholder="Digite o nome do responsável"
								name="responsibleName"
								interfaceOptions={{ width: '50%' }}
								required
							/>
							<TextInput
								label="CPF do responsável"
								placeholder="000.000.000-00"
								name="responsibleCpf"
								mask="999.999.999-99"
								interfaceOptions={{ width: '50%' }}
								required
							/>
						</FormItem>
					</>
				)}

				<FormItem>
					<TextInput
						label="Telefone"
						placeholder="(00) 00000-0000"
						name="phone"
						mask="(99) 99999-9999"
						interfaceOptions={{ width: '50%' }}
						required
					/>
					<TextInput
						label="CEP"
						placeholder="00000-000"
						name="zipCode"
						mask="99999-999"
						interfaceOptions={{ width: '50%' }}
						required
					/>
				</FormItem>

				<FormItem>
					<Controller
						name="stateCity"
						control={methods.control}
						render={({ field }) => (
							<DropdownSelect
								label="Estado"
								placeholder="Selecione"
								options={[
									{ value: 'sp', label: 'São Paulo' },
									{ value: 'rj', label: 'Rio de Janeiro' },
									{ value: 'mg', label: 'Minas Gerais' },
									{ value: 'rs', label: 'Rio Grande do Sul' },
									{ value: 'pr', label: 'Paraná' },
									{ value: 'sc', label: 'Santa Catarina' },
									{ value: 'go', label: 'Goiás' },
									{ value: 'mt', label: 'Mato Grosso' },
									{ value: 'ms', label: 'Mato Grosso do Sul' },
									{ value: 'ba', label: 'Bahia' },
									{ value: 'se', label: 'Sergipe' },
									{ value: 'pe', label: 'Pernambuco' },
									{ value: 'al', label: 'Alagoas' },
									{ value: 'pb', label: 'Paraíba' },
									{ value: 'rn', label: 'Rio Grande do Norte' },
									{ value: 'ce', label: 'Ceará' },
									{ value: 'pi', label: 'Piauí' },
									{ value: 'ma', label: 'Maranhão' },
									{ value: 'pa', label: 'Pará' },
									{ value: 'ap', label: 'Amapá' },
									{ value: 'am', label: 'Amazonas' },
									{ value: 'rr', label: 'Roraima' },
									{ value: 'ac', label: 'Acre' },
									{ value: 'ro', label: 'Rondônia' },
									{ value: 'to', label: 'Tocantins' },
									{ value: 'df', label: 'Distrito Federal' },
									{ value: 'es', label: 'Espírito Santo' },
								]}
								name={field.name}
								value={field.value}
								onChange={field.onChange}
								onBlur={field.onBlur}
								interfaceOptions={{ width: '50%' }}
								required
							/>
						)}
					/>
					<TextInput
						label="Cidade"
						placeholder="Digite a cidade"
						name="city"
						interfaceOptions={{ width: '50%' }}
						required
					/>
				</FormItem>

				<FormItem>
					<TextInput
						label="Endereço"
						placeholder="Digite o endereço"
						name="address"
						interfaceOptions={{ width: '70%' }}
						required
					/>
					<TextInput
						label="Número"
						placeholder="123"
						name="addressNumber"
						interfaceOptions={{ width: '30%' }}
						required
					/>
				</FormItem>
			</FormWrapper>
		</FormProvider>
	);
};
