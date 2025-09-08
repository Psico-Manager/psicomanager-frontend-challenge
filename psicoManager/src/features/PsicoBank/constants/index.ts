export const PSICOBANK_STEPS = {
	ACCOUNT_SETUP: 0,
	MESSAGING: 1,
	PAYMENT: 2,
} as const;

export const STEP_TITLES = [
	'Cadastrar uma conta',
	'Canais de envio e Mensagem de cobrança',
	'Forma de pagamento da cobrança',
] as const;

export const DYNAMIC_MARK_OPTIONS = {
	CUSTOMER_NAME: 'customer-name',
	CUSTOMER_CPF: 'customer-cpf',
	CUSTOMER_PHONE: 'customer-phone',
} as const;

export const DYNAMIC_MARK_LABELS = {
	[DYNAMIC_MARK_OPTIONS.CUSTOMER_NAME]: 'Nome do Cliente',
	[DYNAMIC_MARK_OPTIONS.CUSTOMER_CPF]: 'CPF do Cliente',
	[DYNAMIC_MARK_OPTIONS.CUSTOMER_PHONE]: 'Telefone do Cliente',
} as const;

export const DYNAMIC_MARK_PLACEHOLDERS = {
	[DYNAMIC_MARK_OPTIONS.CUSTOMER_NAME]: 'NOME_CLIENTE',
	[DYNAMIC_MARK_OPTIONS.CUSTOMER_CPF]: 'CPF_CLIENTE',
	[DYNAMIC_MARK_OPTIONS.CUSTOMER_PHONE]: 'TELEFONE_CLIENTE',
} as const;
