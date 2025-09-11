export const inputMasks = {
  removeNonNumeric: (value: string): string => {
    return value.replace(/\D/g, "");
  },

  cpf: (value: string): string => {
    const numericValue = inputMasks.removeNonNumeric(value);

    if (numericValue.length <= 3) {
      return numericValue;
    } else if (numericValue.length <= 6) {
      return `${numericValue.slice(0, 3)}.${numericValue.slice(3)}`;
    } else if (numericValue.length <= 9) {
      return `${numericValue.slice(0, 3)}.${numericValue.slice(
        3,
        6
      )}.${numericValue.slice(6)}`;
    } else {
      return `${numericValue.slice(0, 3)}.${numericValue.slice(
        3,
        6
      )}.${numericValue.slice(6, 9)}-${numericValue.slice(9, 11)}`;
    }
  },

  phone: (value: string): string => {
    const numericValue = inputMasks.removeNonNumeric(value);

    if (numericValue.length <= 2) {
      return numericValue;
    } else if (numericValue.length <= 7) {
      return `(${numericValue.slice(0, 2)}) ${numericValue.slice(2)}`;
    } else if (numericValue.length <= 10) {
      return `(${numericValue.slice(0, 2)}) ${numericValue.slice(
        2,
        6
      )}-${numericValue.slice(6)}`;
    } else {
      return `(${numericValue.slice(0, 2)}) ${numericValue.slice(
        2,
        7
      )}-${numericValue.slice(7, 11)}`;
    }
  },

  cep: (value: string): string => {
    const numericValue = inputMasks.removeNonNumeric(value);

    if (numericValue.length <= 5) {
      return numericValue;
    } else {
      return `${numericValue.slice(0, 5)}-${numericValue.slice(5, 8)}`;
    }
  },

  cnpj: (value: string): string => {
    const numericValue = inputMasks.removeNonNumeric(value);

    if (numericValue.length <= 2) {
      return numericValue;
    } else if (numericValue.length <= 5) {
      return `${numericValue.slice(0, 2)}.${numericValue.slice(2)}`;
    } else if (numericValue.length <= 8) {
      return `${numericValue.slice(0, 2)}.${numericValue.slice(
        2,
        5
      )}.${numericValue.slice(5)}`;
    } else if (numericValue.length <= 12) {
      return `${numericValue.slice(0, 2)}.${numericValue.slice(
        2,
        5
      )}.${numericValue.slice(5, 8)}/${numericValue.slice(8)}`;
    } else {
      return `${numericValue.slice(0, 2)}.${numericValue.slice(
        2,
        5
      )}.${numericValue.slice(5, 8)}/${numericValue.slice(
        8,
        12
      )}-${numericValue.slice(12, 14)}`;
    }
  },

  getMaskFunction: (fieldName: string): ((value: string) => string) | null => {
    const maskMap: Record<string, (value: string) => string> = {
      cpf: inputMasks.cpf,
      phone: inputMasks.phone,
      telefone: inputMasks.phone,
      cep: inputMasks.cep,
      cnpj: inputMasks.cnpj,
    };

    return maskMap[fieldName.toLowerCase()] || null;
  },

  applyMask: (fieldName: string, value: string): string => {
    const maskFunction = inputMasks.getMaskFunction(fieldName);
    return maskFunction ? maskFunction(value) : value;
  },

  getMaxLength: (fieldName: string): number | undefined => {
    const lengthMap: Record<string, number> = {
      cpf: 14,
      phone: 15,
      telefone: 15,
      cep: 9,
      cnpj: 18,
    };

    return lengthMap[fieldName.toLowerCase()];
  },

  unmask: (value: string): string => {
    return inputMasks.removeNonNumeric(value);
  },

  isValidFormat: (fieldName: string, value: string): boolean => {
    const patterns: Record<string, RegExp> = {
      cpf: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
      phone: /^\(\d{2}\) \d{4,5}-\d{4}$/,
      telefone: /^\(\d{2}\) \d{4,5}-\d{4}$/,
      cep: /^\d{5}-\d{3}$/,
      cnpj: /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/,
    };

    const pattern = patterns[fieldName.toLowerCase()];
    return pattern ? pattern.test(value) : true;
  },

  validateCPF: (cpf: string): boolean => {
    const numericCPF = inputMasks.removeNonNumeric(cpf);

    if (numericCPF.length !== 11 || /^(.)\1*$/.test(numericCPF)) {
      return false;
    }

    let sum = 0;
    let remainder;

    for (let i = 1; i <= 9; i++) {
      sum += parseInt(numericCPF.substring(i - 1, i)) * (11 - i);
    }

    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(numericCPF.substring(9, 10))) return false;

    sum = 0;
    for (let i = 1; i <= 10; i++) {
      sum += parseInt(numericCPF.substring(i - 1, i)) * (12 - i);
    }

    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(numericCPF.substring(10, 11))) return false;

    return true;
  },

  validateCNPJ: (cnpj: string): boolean => {
    const numericCNPJ = inputMasks.removeNonNumeric(cnpj);

    if (numericCNPJ.length !== 14 || /^(.)\1*$/.test(numericCNPJ)) {
      return false;
    }

    const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

    let sum = 0;
    for (let i = 0; i < 12; i++) {
      sum += parseInt(numericCNPJ.charAt(i)) * weights1[i];
    }

    let remainder = sum % 11;
    const digit1 = remainder < 2 ? 0 : 11 - remainder;

    if (digit1 !== parseInt(numericCNPJ.charAt(12))) return false;

    sum = 0;
    for (let i = 0; i < 13; i++) {
      sum += parseInt(numericCNPJ.charAt(i)) * weights2[i];
    }

    remainder = sum % 11;
    const digit2 = remainder < 2 ? 0 : 11 - remainder;

    return digit2 === parseInt(numericCNPJ.charAt(13));
  },
};
