
export const applyMask = (value: string, mask: string): string => {
	let i = 0;
	const digits = value.replace(/\D/g, '');

	let formatted = '';
	for (const char of mask) {
		if (char === '9') {
			if (digits[i]) {
				formatted += digits[i++];
			} else {
				break;
			}
		} else {
			if (digits[i]) {
				formatted += char;
			}
		}
	}

	return formatted;
};

export const removeFormatting = (value: string): string => {
	return value.replace(/\D/g, '');
};

export const formatCPF = (cpf: string): string => {
	return applyMask(cpf, '999.999.999-99');
};

export const formatCNPJ = (cnpj: string): string => {
	return applyMask(cnpj, '99.999.999/9999-99');
};

export const formatPhone = (phone: string): string => {
	const digits = removeFormatting(phone);
	if (digits.length === 10) {
		return applyMask(digits, '(99) 9999-9999');
	}
	return applyMask(digits, '(99) 99999-9999');
};

export const formatCEP = (cep: string): string => {
	return applyMask(cep, '99999-999');
};
