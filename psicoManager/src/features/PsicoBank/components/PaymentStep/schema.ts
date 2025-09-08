import z from 'zod';

export const paymentSchema = z.object({
	methods: z.array(z.string()).min(1, 'Escolha pelo menos um método de pagamento'),
	fine: z.boolean().default(false).optional(),
	fineValue: z.coerce.number().optional(),
	interest: z.boolean().default(false).optional(),
});

export type PaymentFormValues = z.infer<typeof paymentSchema>;
