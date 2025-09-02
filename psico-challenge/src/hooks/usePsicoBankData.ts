import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { 
  psicoBankFormSchema, 
  step2Schema, 
  type PsicoBankFormData, 
  type Step2FormData 
} from '@/schemas/psico-bank-form';
import {
  saveFormDataToStorage,
  getFormDataFromStorage,
  saveStep2DataToStorage,
  getStep2DataFromStorage,
  clearPsicoBankStorage,
  isStep1Complete,
} from '@/utils/localStorage';

export const usePsicoBankData = (isOpen: boolean) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [step2Data, setStep2Data] = useState({
    marcacaoDinamica: "",
    conteudoMensagem: "Olá {{NOME_CLIENTE}}! Estou te mandando um link no qual você consegue ver a melhor forma de pagamento das nossas sessões. Obrigado!"
  });
  const [step2Errors, setStep2Errors] = useState<{[key: string]: string}>({});
  const [step3Data, setStep3Data] = useState({
    enablePix: true,
    enableCredit: false,
    enableBoleto: false,
    chargeFine: false,
    finePercent: "0,0",
    chargeDailyInterest: false,
  });

  const form = useForm<PsicoBankFormData>({
    resolver: zodResolver(psicoBankFormSchema),
    defaultValues: {
      nomeProfissional: "João Silva",
      banco: "",
      agencia: "",
      contaComDigito: "",
      tipoConta: "",
      tipoPessoa: "",
      cpf: "",
      telefone: "",
      nomeCompleto: "",
      cep: "",
      estado: "",
      cidade: "",
      endereco: "",
      numero: "",
    },
  });

  const watchedValues = form.watch();

  useEffect(() => {
    if (isOpen) {
      const savedFormData = getFormDataFromStorage();
      const savedStep2Data = getStep2DataFromStorage();
      
      console.log('📂 Carregando dados do localStorage:', { savedFormData, savedStep2Data });
      
      Object.keys(savedFormData).forEach((key) => {
        form.setValue(key as keyof PsicoBankFormData, savedFormData[key as keyof PsicoBankFormData] || "");
      });
      
      setStep2Data({
        marcacaoDinamica: savedStep2Data.marcacaoDinamica || "",
        conteudoMensagem: savedStep2Data.conteudoMensagem || "Olá {{NOME_CLIENTE}}! Estou te mandando um link no qual você consegue ver a melhor forma de pagamento das nossas sessões. Obrigado!"
      });
      
      if (isStep1Complete()) {
        setCurrentStep(1);
      }
    }
  }, [isOpen, form]);

  useEffect(() => {
    if (isOpen) {
      console.log('💾 Salvando dados do Step 1:', watchedValues);
      saveFormDataToStorage(watchedValues);
    }
  }, [watchedValues, isOpen]);

  useEffect(() => {
    if (isOpen && currentStep === 1) {
      console.log('💾 Salvando dados do Step 2:', step2Data);
      saveStep2DataToStorage(step2Data);
    }
  }, [step2Data, isOpen, currentStep]);

  const handleNext = async (): Promise<{ completed?: boolean; error?: string; data?: unknown }> => {
    if (currentStep === 0) {
      console.log('✅ Validando Step 1...');
      const isValid = await form.trigger();
      if (!isValid) {
        console.log('❌ Step 1 inválido');
        return { error: 'STEP1_INVALID' };
      }
      const values = form.getValues();
      saveFormDataToStorage(values);
      setCurrentStep(1);
      return {};
    } else if (currentStep === 1) {
      console.log('✅ Validando Step 2...');
      const validation = step2Schema.safeParse(step2Data);
      if (validation.success) {
        console.log('✅ Step 2 válido, dados:', step2Data);
        saveStep2DataToStorage(step2Data);
        setCurrentStep(2);
        setStep2Errors({});
        return {};
      } else {
        console.log('❌ Step 2 inválido:', validation.error);
        const errors: {[key: string]: string} = {};
        validation.error.issues.forEach(err => {
          errors[err.path[0] as string] = err.message;
        });
        setStep2Errors(errors);
        return { error: 'STEP2_INVALID' };
      }
    } else {
      const totalSelected = [step3Data.enablePix, step3Data.enableCredit, step3Data.enableBoleto].filter(Boolean).length;
      if (totalSelected !== 1) {
        console.log('❌ Step 3 inválido: selecione exatamente um método de pagamento');
        return { error: 'STEP3_PAYMENT_METHOD' };
      }
      if (step3Data.chargeFine) {
        const normalized = step3Data.finePercent.replace(/\./g, '').replace(',', '.');
        const n = parseFloat(normalized);
        if (isNaN(n) || n < 0 || n > 100) {
          console.log('❌ Step 3 inválido: valor de multa inválido');
          return { error: 'STEP3_FINE_INVALID' };
        }
      }

      const allData = { 
        formData: watchedValues,
        step2Data,
        step3Data,
      };
      console.log('🎉 Dados completos finais:', allData);
      clearPsicoBankStorage();
      return { completed: true, data: allData };
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      console.log(`⬅️ Voltando do step ${currentStep} para ${currentStep - 1}`);
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInsertMarcacao = () => {
    if (step2Data.marcacaoDinamica) {
      const currentMessage = step2Data.conteudoMensagem || "";
      const newMessage = currentMessage + ` ${step2Data.marcacaoDinamica}`;
      console.log('📝 Inserindo marcação:', step2Data.marcacaoDinamica);
      setStep2Data(prev => ({ ...prev, conteudoMensagem: newMessage }));
    }
  };

  const resetForm = () => {
    console.log('🔄 Resetando formulário');
    setCurrentStep(0);
    form.reset();
    setStep2Data({
      marcacaoDinamica: "",
      conteudoMensagem: "Olá {{NOME_CLIENTE}}! Estou te mandando um link no qual você consegue ver a melhor forma de pagamento das nossas sessões. Obrigado!"
    });
    setStep2Errors({});
  };

  return {
    currentStep,
    setCurrentStep,
    step2Data,
    setStep2Data,
    step2Errors,
    step3Data,
    setStep3Data,
    form,
    watchedValues,
    handleNext,
    handlePrevious,
    handleInsertMarcacao,
    resetForm,
  };
};
