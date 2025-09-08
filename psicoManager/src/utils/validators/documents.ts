
export const validateCPF = (cpf: string): boolean => {

	const cleanCPF = cpf.replace(/\D/g, '');

	if (cleanCPF.length !== 11 || /^(\d)\1+$/.test(cleanCPF)) {
		return false;
	}

	let sum = 0;
	for (let i = 0; i < 9; i++) {
		sum += Number(cleanCPF[i]) * (10 - i);
	}
	let remainder = (sum * 10) % 11;
	if (remainder === 10) remainder = 0;
	if (remainder !== Number(cleanCPF[9])) return false;

	sum = 0;
	for (let i = 0; i < 10; i++) {
		sum += Number(cleanCPF[i]) * (11 - i);
	}
	remainder = (sum * 10) % 11;
	if (remainder === 10) remainder = 0;

	return remainder === Number(cleanCPF[10]);
};

export const validateCNPJ = (cnpj: string): boolean => {

	const cleanCNPJ = cnpj.replace(/\D/g, '');

	if (cleanCNPJ.length !== 14 || /^(\d)\1+$/.test(cleanCNPJ)) {
		return false;
	}

	let length = cleanCNPJ.length - 2;
	let numbers = cleanCNPJ.substring(0, length);
	let digits = cleanCNPJ.substring(length);
	let sum = 0;
	let pos = length - 7;

	for (let i = length; i >= 1; i--) {
		sum += Number(numbers[length - i]) * pos--;
		if (pos < 2) pos = 9;
	}
	let result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
	if (result !== Number(digits[0])) return false;

	length++;
	numbers = cleanCNPJ.substring(0, length);
	sum = 0;
	pos = length - 7;

	for (let i = length; i >= 1; i--) {
		sum += Number(numbers[length - i]) * pos--;
		if (pos < 2) pos = 9;
	}
	result = sum % 11 < 2 ? 0 : 11 - (sum % 11);

	return result === Number(digits[1]);
};

export const validateEmail = (email: string): boolean => {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
	const cleanPhone = phone.replace(/\D/g, '');

	return cleanPhone.length === 10 || cleanPhone.length === 11;
};

export const validateCEP = (cep: string): boolean => {
	const cleanCEP = cep.replace(/\D/g, '');
	return cleanCEP.length === 8;
};
