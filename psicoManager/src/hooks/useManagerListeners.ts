import { useListener } from './useListener';

interface ClickNextButtonListen {
	step: number;
}

interface NextStepListen {
	step: number;
	data: Record<string, unknown>;
}

export const useManagerListeners = () => {
	const clickNextButtonListen = useListener<ClickNextButtonListen>('form-click-next-button');
	const nextStepListen = useListener<NextStepListen>('form-next-step');

	return {
		clickNextButtonListen,
		nextStepListen,
	};
};
