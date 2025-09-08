import type { ReactNode } from 'react';
import { StyledContainer, LayoutWrapper } from './styles';

interface ContainerProps {
  children: ReactNode;
  withLayout?: boolean;
  padding?: string;
  className?: string;
}

export const Container: React.FC<ContainerProps> = ({ 
  children, 
  withLayout = false,
  padding,
  className,
  ...rest
}) => {
  const content = (
    <StyledContainer $padding={padding} className={className} {...rest}>
      {children}
    </StyledContainer>
  );
  
  return withLayout ? <LayoutWrapper>{content}</LayoutWrapper> : content;
};

export const ContainerContent = Container;

export const ContainerLayout: React.FC<{ children: ReactNode }> = ({ children }) => (
  <Container withLayout>{children}</Container>
);
