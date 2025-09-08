import { MdAdd } from '@/icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRef, useState, useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import ReactQuill from 'react-quill-new';

import { Button } from '@/components/Button';
import { DropdownSelect } from '@/components/DropdownSelect';

import { DYNAMIC_MARK_LABELS, DYNAMIC_MARK_OPTIONS, DYNAMIC_MARK_PLACEHOLDERS, PSICOBANK_STEPS } from '../../constants';
import type { DynamicMarkOption, PsicoBankStepData } from '../../types';
import type { MessagingFormValues } from './schema';
import { messagingSchema } from './schema';
import { ErrorMessage, FormItem, FormWrapper, Label, LabelWrapper, Subtitle, TextArea } from './styles';

interface MessagingStepProps {
	onSubmit: (data: PsicoBankStepData) => void;
	savedData?: MessagingFormValues;
}

export const MessagingStep: React.FC<MessagingStepProps> = ({ onSubmit, savedData }) => {
	const quillRef = useRef<ReactQuill | null>(null);
	const [dynamicMark, setDynamicMark] = useState<DynamicMarkOption>();

	const methods = useForm<MessagingFormValues>({
		resolver: zodResolver(messagingSchema),
		mode: 'onChange',
		defaultValues: savedData || {
			message:
				'Olá {{NOME_CLIENTE}}, Estou te mandando um link no qual você consegue ver a melhor forma de pagamento das nossas sessões. Obrigado!',
		},
	});

	const { reset } = methods;

	// Reset form quando savedData mudar
	useEffect(() => {
		if (savedData) {
			reset(savedData);
		}
	}, [savedData, reset]);

	const handleSubmit = (data: MessagingFormValues) => {
		onSubmit({
			step: PSICOBANK_STEPS.MESSAGING,
			data,
		});
	};

	const insertDynamicMark = () => {
		const quill = quillRef.current?.getEditor();
		if (!quill || !dynamicMark) return;

		const markName = DYNAMIC_MARK_PLACEHOLDERS[dynamicMark];
		const formattedMark = `{{${markName}}}`;

		const range = quill.getSelection(true);
		quill.insertText(range ? range.index : 0, formattedMark);

		const newContent = quill.root.innerHTML;
		methods.setValue('message', newContent, { shouldValidate: true });
	};

	const dynamicMarkOptions = Object.entries(DYNAMIC_MARK_OPTIONS).map(([, value]) => ({
		value,
		label: DYNAMIC_MARK_LABELS[value],
	}));

	return (
		<FormProvider {...methods}>
			<form id="psicobank-step-1" onSubmit={methods.handleSubmit(handleSubmit)}>
				<FormWrapper>
					<Subtitle>Canais de envio e Mensagem de cobrança</Subtitle>
					<FormItem>
						<DropdownSelect
							label="Marcação dinâmica"
							placeholder="Selecione"
							options={dynamicMarkOptions}
							name="dynamic-mark"
							onChange={async value => setDynamicMark(value.target.value as DynamicMarkOption)}
							interfaceOptions={{ width: '100%' }}
						/>
						<div>
							<Button label="Inserir" icon={MdAdd} theme="secondary" onClick={insertDynamicMark} />
						</div>
					</FormItem>
					<LabelWrapper>
						<Label>Conteúdo da mensagem:</Label>
						<TextArea
							ref={quillRef}
							theme="snow"
							defaultValue={methods.getValues('message')}
							onChange={html => methods.setValue('message', html, { shouldValidate: true })}
						/>
						{methods.formState.errors.message && (
							<ErrorMessage>{methods.formState.errors.message.message}</ErrorMessage>
						)}
					</LabelWrapper>
				</FormWrapper>
			</form>
		</FormProvider>
	);
};
