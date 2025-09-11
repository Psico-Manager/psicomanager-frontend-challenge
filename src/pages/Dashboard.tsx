import React, { useState } from "react";
import styled from "styled-components";
import { MainLayout } from "../components/templates/MainLayout";
import { WizardModal } from "../components/organisms/WizardModal";
import { Toast } from "../components/molecules/Toast";

const DashboardContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: ${({ theme }) => theme.spacing.xl};
  background: ${({ theme }) => theme.colors.neutral05};
`;

const ContentCard = styled.div`
  background: white;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  box-shadow: ${({ theme }) => theme.shadows.md};
  text-align: center;
  max-width: 600px;
  width: 100%;
`;

const Title = styled.h1`
  font-size: ${({ theme }) => theme.typography.sizes.xxl};
  color: ${({ theme }) => theme.colors.neutral90};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const Description = styled.p`
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  color: ${({ theme }) => theme.colors.neutral70};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  line-height: 1.6;
`;

const ActivateButton = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: ${({ theme }) => theme.typography.sizes.lg};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }

  &:active {
    transform: translateY(0);
  }
`;

export const Dashboard: React.FC = () => {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const handleActivatePsicoBank = () => {
    setIsWizardOpen(true);
  };

  const handleWizardComplete = () => {
    setIsWizardOpen(false);
    setShowSuccessToast(true);
    
    // Esconder o toast após 3 segundos
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 3000);
  };

  const handleWizardCancel = () => {
    setIsWizardOpen(false);
  };

  return (
    <MainLayout>
      <DashboardContainer>
        <ContentCard>
          <Title>Ativar PsicoBank</Title>
          <Description>
            Configure sua conta bancária e opções de cobrança para começar a usar o PsicoBank. 
            O processo é rápido e guiado, com validação em tempo real.
          </Description>
          <ActivateButton onClick={handleActivatePsicoBank}>
            Ativar PsicoBank
          </ActivateButton>
        </ContentCard>

        {isWizardOpen && (
          <WizardModal
            isOpen={isWizardOpen}
            onClose={handleWizardCancel}
            onComplete={handleWizardComplete}
          />
        )}

        {showSuccessToast && (
          <Toast
            type="success"
            message="PsicoBank ativado com sucesso!"
            onClose={() => setShowSuccessToast(false)}
          />
        )}
      </DashboardContainer>
    </MainLayout>
  );
};

export default Dashboard;

