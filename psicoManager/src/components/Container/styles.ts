import styled from 'styled-components';

interface StyledContainerProps {
  $padding?: string;
}

export const StyledContainer = styled.div<StyledContainerProps>`
  padding: ${props => props.$padding || '1rem'};
`;

export const LayoutWrapper = styled.div`
  
  display: block;
`;
