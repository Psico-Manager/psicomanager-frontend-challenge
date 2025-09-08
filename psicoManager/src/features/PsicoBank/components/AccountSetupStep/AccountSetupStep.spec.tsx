import { render, screen, fireEvent, waitFor } from '@/test-utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import { AccountSetupStep } from './index';
import { accountSetupSchema, type AccountSetupFormValues } from './schema';

vi.mock('@/icons', () => ({
	BsCaretDownFill: () => <div data-testid="caret-icon" />,
}));

const TestWrapper = ({
	children,
	defaultValues = {},
}: {
	children: React.ReactNode;
	defaultValues?: Partial<AccountSetupFormValues>;
}) => {
	const methods = useForm<AccountSetupFormValues>({
		resolver: zodResolver(accountSetupSchema),
		defaultValues: defaultValues as any,
	});

	return <FormProvider {...methods}>{children}</FormProvider>;
};

describe('AccountSetupStep', () => {
	const mockOnSubmit = vi.fn();

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('should render basic form structure', () => {
		render(
			<TestWrapper>
				<AccountSetupStep onSubmit={mockOnSubmit} />
			</TestWrapper>,
		);

		expect(screen.getByText('Banco')).toBeInTheDocument();
		expect(screen.getByText('Tipo de pessoa')).toBeInTheDocument();
		expect(screen.getByLabelText('Agência')).toBeInTheDocument();
	});

	it('should render text input fields', () => {
		render(
			<TestWrapper>
				<AccountSetupStep onSubmit={mockOnSubmit} />
			</TestWrapper>,
		);

		expect(screen.getByLabelText('Agência')).toBeInTheDocument();
		expect(screen.getByLabelText('Conta com dígito')).toBeInTheDocument();
		expect(screen.getByLabelText('Telefone')).toBeInTheDocument();
		expect(screen.getByLabelText('CEP')).toBeInTheDocument();
		expect(screen.getByLabelText('Cidade')).toBeInTheDocument();
		expect(screen.getByLabelText('Endereço')).toBeInTheDocument();
		expect(screen.getByLabelText('Número')).toBeInTheDocument();
	});

	it('should handle text input changes', async () => {
		render(
			<TestWrapper>
				<AccountSetupStep onSubmit={mockOnSubmit} />
			</TestWrapper>,
		);

		const agencyInput = screen.getByLabelText('Agência');

		fireEvent.change(agencyInput, { target: { value: '1234' } });

		await waitFor(() => {
			expect(agencyInput).toHaveValue('1234');
		});
	});

	it('should render dropdown fields', () => {
		render(
			<TestWrapper>
				<AccountSetupStep onSubmit={mockOnSubmit} />
			</TestWrapper>,
		);

		expect(screen.getByLabelText('Banco')).toBeInTheDocument();
		expect(screen.getByLabelText('Tipo de pessoa')).toBeInTheDocument();
		expect(screen.getByLabelText('Tipo de conta')).toBeInTheDocument();
		expect(screen.getByLabelText('Estado')).toBeInTheDocument();
	});

	it('should call onSubmit when form is submitted with valid data', async () => {
		const validData = {
			typeOfPerson: 'pessoa-fisica' as const,
			accountBank: 'banco-do-brasil',
			accountType: 'corrente',
			accountAgency: '1234',
			accountWithDigit: '12345-6',
			cpf: '11144477735',
			fullName: 'João da Silva Santos',
			phone: '11999887766',
			zipCode: '01234567',
			stateCity: 'SP',
			city: 'São Paulo',
			address: 'Rua das Flores',
			addressNumber: '123',
		};

		const TestWrapperWithSubmit = ({ children }: { children: React.ReactNode }) => {
			const methods = useForm<AccountSetupFormValues>({
				resolver: zodResolver(accountSetupSchema),
				defaultValues: validData,
			});

			return (
				<FormProvider {...methods}>
					<form
						onSubmit={methods.handleSubmit(data => {
							mockOnSubmit({
								step: 0,
								data,
							});
						})}>
						{children}
						<button type="submit">Submit</button>
					</form>
				</FormProvider>
			);
		};

		render(
			<TestWrapperWithSubmit>
				<AccountSetupStep onSubmit={mockOnSubmit} />
			</TestWrapperWithSubmit>,
		);

		const submitButton = screen.getByRole('button', { name: 'Submit' });
		fireEvent.click(submitButton);

		await waitFor(() => {
			expect(mockOnSubmit).toHaveBeenCalled();
		});
	});

	it('should apply phone mask to input', async () => {
		render(
			<TestWrapper>
				<AccountSetupStep onSubmit={mockOnSubmit} />
			</TestWrapper>,
		);

		const phoneInput = screen.getByLabelText('Telefone');
		fireEvent.change(phoneInput, { target: { value: '11999887766' } });

		await waitFor(() => {
			expect(phoneInput).toHaveValue('(11) 99988-7766');
		});
	});

	it('should apply CEP mask to input', async () => {
		render(
			<TestWrapper>
				<AccountSetupStep onSubmit={mockOnSubmit} />
			</TestWrapper>,
		);

		const cepInput = screen.getByLabelText('CEP');
		fireEvent.change(cepInput, { target: { value: '01234567' } });

		await waitFor(() => {
			expect(cepInput).toHaveValue('01234-567');
		});
	});

	it('should validate required fields on submit', async () => {
		const TestWrapperWithSubmit = ({ children }: { children: React.ReactNode }) => {
			const methods = useForm<AccountSetupFormValues>({
				resolver: zodResolver(accountSetupSchema),
			});

			return (
				<FormProvider {...methods}>
					<form
						onSubmit={methods.handleSubmit(data => {
							mockOnSubmit({
								step: 0,
								data,
							});
						})}>
						{children}
						<button type="submit">Submit</button>
					</form>
				</FormProvider>
			);
		};

		render(
			<TestWrapperWithSubmit>
				<AccountSetupStep onSubmit={mockOnSubmit} />
			</TestWrapperWithSubmit>,
		);

		const submitButton = screen.getByRole('button', { name: 'Submit' });
		fireEvent.click(submitButton);

		await waitFor(() => {
			expect(mockOnSubmit).not.toHaveBeenCalled();
		});
	});

	it('should render form with correct structure', () => {
		render(
			<TestWrapper>
				<AccountSetupStep onSubmit={mockOnSubmit} />
			</TestWrapper>,
		);

		const form = document.getElementById('psicobank-step-0');
		expect(form).toBeInTheDocument();
		expect(form).toHaveAttribute('id', 'psicobank-step-0');
	});
});
