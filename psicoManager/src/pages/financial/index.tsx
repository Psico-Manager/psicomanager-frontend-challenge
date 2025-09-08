import { PsicoBankDialog } from '@/features/PsicoBank';
import { useState } from 'react';

import { Button } from '@/components/Button';

import { Container } from './styles';

export const FinancialPage: React.FC = () => {
	const [modalIsOpen, setModalIsOpen] = useState(false);

	return (
		<>
			<Container>
				<Button label="Ativar o PsicoBank" onClick={() => setModalIsOpen(true)} />
			</Container>
			<PsicoBankDialog isOpen={modalIsOpen} setIsOpen={setModalIsOpen} />
		</>
	);
};
