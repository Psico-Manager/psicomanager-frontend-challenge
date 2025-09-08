import React from 'react';

import { Container, Description, List, ListItem, Title } from './styles';

interface AlertBoxProps {
	title?: string;
	description?: string;
	list?: string[];
	color?: string;
	textColor?: string;
}

export const AlertBox: React.FC<AlertBoxProps> = ({ title, description, list, color, textColor }) => {
	return (
		<Container $backgroundColor={color} $textColor={textColor}>
			{title && <Title>{title}</Title>}
			{description && <Description>{description}</Description>}
			{list && list.length > 0 && (
				<List>
					{list.map((item, index) => (
						<ListItem key={index}>{item}</ListItem>
					))}
				</List>
			)}
		</Container>
	);
};
