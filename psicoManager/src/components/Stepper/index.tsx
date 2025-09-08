import { ActiveIcon, DoneIcon, PendingIcon } from '@/icons';
import React from 'react';

import { Container, StepLabel, StepperWrapper, StepWrapper } from './styles';

export interface StepDetails {
	title: string;
	componentView?: React.ReactNode;
}

export type StepStatus = 'done' | 'active' | 'pending';

interface StepperProps {
	stepperDetails: StepDetails[];
	activeStep: number;

	onStepClick?: (stepIndex: number) => void;

	allowKeyboardNavigation?: boolean;
}

const StepCircle: React.FC<{ status: StepStatus }> = ({ status }) => {
	if (status === 'done') return <DoneIcon />;
	if (status === 'active') return <ActiveIcon />;
	return <PendingIcon />;
};

export const Stepper: React.FC<StepperProps> = ({
	stepperDetails,
	activeStep,
	onStepClick,
	allowKeyboardNavigation,
}) => {
	const handleKeyDown = (event: React.KeyboardEvent, stepIndex: number) => {
		if (!allowKeyboardNavigation || !onStepClick) return;

		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();

			if (stepIndex <= activeStep) {
				onStepClick(stepIndex);
			}
		}
	};

	const handleClick = (stepIndex: number) => {
		if (!onStepClick) return;

		if (stepIndex <= activeStep) {
			onStepClick(stepIndex);
		}
	};

	return (
		<Container
			role="progressbar"
			aria-valuemin={0}
			aria-valuemax={stepperDetails.length - 1}
			aria-valuenow={activeStep}>
			<li>
				<StepperWrapper>
					{stepperDetails.map((step, index) => {
						let status: StepStatus =
							index < activeStep ? 'done' : index === activeStep ? 'active' : 'pending';

						const isClickable = onStepClick && index <= activeStep;

						return (
							<StepWrapper
								key={index}
								status={status}
								$clickable={isClickable}
								onClick={() => handleClick(index)}
								onKeyDown={e => handleKeyDown(e, index)}
								tabIndex={isClickable ? 0 : -1}
								role="button"
								aria-label={`${step.title} - ${status === 'done' ? 'Concluído' : status === 'active' ? 'Atual' : 'Pendente'}`}
								aria-current={status === 'active' ? 'step' : undefined}>
								<StepCircle status={status} />
								<StepLabel status={status}>{step.title}</StepLabel>
							</StepWrapper>
						);
					})}
				</StepperWrapper>
			</li>
		</Container>
	);
};
