import React, { useState } from "react";
import styled from "styled-components";
import type { MainLayoutProps } from "./MainLayout.types";
import { Navbar } from "../../organisms/Navbar";
import { Sidebar } from "../../organisms/Sidebar";
import { Button } from "../../atoms/Button";
import type { IconName } from "../../atoms/Icon/Icon.types";

const LayoutContainer = styled.div`
  position: relative;
  width: 100vw;
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.neutral00};
`;

const MainContent = styled.main`
  margin-left: 0;
  margin-top: 45px;
  min-height: calc(100vh - 45px);
  background: ${({ theme }) => theme.colors.neutral00};

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin-left: 90px;
    margin-top: 49px;
    min-height: calc(100vh - 49px);
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    margin-top: 56px;
    min-height: calc(100vh - 56px);
  }
`;

const ContentArea = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: calc(100vh - 45px);

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: calc(100vw - 90px);
    height: calc(100vh - 49px);
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    height: calc(100vh - 56px);
  }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.sm};
  gap: ${({ theme }) => theme.spacing.md};

  width: 220px;
  height: 372px;

  flex: none;
  order: 0;
  flex-grow: 0;
`;

const IllustrationContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 10px 50px;
  gap: ${({ theme }) => theme.spacing.sm};

  width: 200px;
  height: 200px;

  flex: none;
  order: 0;
  flex-grow: 0;
`;

const Illustration = styled.div`
  width: 100px;
  min-width: 86px;
  max-width: 150px;
  height: 180px;
  min-height: 126px;

  background: url("/4-PSICO-IAGO.png") no-repeat center;
  background-size: contain;

  flex: none;
  order: 0;
  align-self: stretch;
  flex-grow: 1;
`;

const EmptyStateContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0px;
  gap: ${({ theme }) => theme.spacing.md};

  width: 200px;
  height: 136px;

  flex: none;
  order: 1;
  align-self: stretch;
  flex-grow: 0;
`;

const EmptyStateText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0px;
  gap: ${({ theme }) => theme.spacing.sm};

  width: 200px;
  height: 88px;

  flex: none;
  order: 0;
  align-self: stretch;
  flex-grow: 0;
`;

const EmptyStateTitle = styled.h3`
  width: 200px;
  height: 20px;

  font-family: ${({ theme }) => theme.typography.body2Bold.fontFamily};
  font-weight: ${({ theme }) => theme.typography.body2Bold.fontWeight};
  font-size: ${({ theme }) => theme.typography.body2Bold.fontSize};
  line-height: ${({ theme }) => theme.typography.body2Bold.lineHeight};
  text-align: center;

  color: ${({ theme }) => theme.colors.neutral90};

  flex: none;
  order: 0;
  align-self: stretch;
  flex-grow: 0;
  margin: 0;
`;

const EmptyStateDescription = styled.p`
  width: 200px;
  height: 60px;

  font-family: ${({ theme }) => theme.typography.body2Regular.fontFamily};
  font-weight: ${({ theme }) => theme.typography.body2Regular.fontWeight};
  font-size: ${({ theme }) => theme.typography.body2Regular.fontSize};
  line-height: ${({ theme }) => theme.typography.body2Regular.lineHeight};
  text-align: center;

  color: ${({ theme }) => theme.colors.neutral70};

  flex: none;
  order: 1;
  align-self: stretch;
  flex-grow: 0;
  margin: 0;
`;

const PsicoBankButton = styled.button`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.xl}`};
  gap: ${({ theme }) => theme.spacing.sm};

  width: 198px;
  height: 32px;

  background: ${({ theme }) => theme.colors.primary00};
  border-radius: 8px;
  border: none;
  cursor: pointer;

  flex: none;
  order: 1;
  flex-grow: 0;

  &:hover {
    background: ${({ theme }) => theme.colors.primary30};
  }

  &:active {
    transform: translateY(1px);
  }
`;

const ButtonText = styled.span`
  width: 134px;
  height: 24px;

  font-family: ${({ theme }) => theme.typography.body1Regular.fontFamily};
  font-weight: ${({ theme }) => theme.typography.body1Regular.fontWeight};
  font-size: ${({ theme }) => theme.typography.body1Regular.fontSize};
  line-height: ${({ theme }) => theme.typography.body1Regular.lineHeight};
  display: flex;
  align-items: center;
  text-align: center;

  color: ${({ theme }) => theme.colors.primary10};

  flex: none;
  order: 0;
  flex-grow: 0;
`;

const defaultSidebarItems = [
  {
    id: "dashboard",
    label: "Painel",
    icon: "gauge" as IconName,
    active: false,
  },
  {
    id: "clients",
    label: "Clientes",
    icon: "users" as IconName,
    active: false,
  },
  {
    id: "schedule",
    label: "Agenda",
    icon: "calendar" as IconName,
    active: false,
  },
  {
    id: "financial",
    label: "Financeiro",
    icon: "money" as IconName,
    active: true,
  },
  {
    id: "reports",
    label: "Relatórios",
    icon: "fileLines" as IconName,
    active: false,
  },
  {
    id: "marketing",
    label: "Marketing",
    icon: "bullhorn" as IconName,
    active: false,
  },
  {
    id: "settings",
    label: "Configuração",
    icon: "gear" as IconName,
    active: false,
  },
  {
    id: "clinic",
    label: "Minha clínica",
    icon: "building" as IconName,
    active: false,
  },
];

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  onPsicoBankClick,
  sidebarItems = defaultSidebarItems,
  onSidebarItemClick,
  className,
  "data-testid": dataTestId,
}) => {
  const [activePage, setActivePage] = useState("financial");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSidebarClick = (itemId: string) => {
    if (itemId !== "financial") return;
    setActivePage(itemId);
    onSidebarItemClick?.(itemId);
  };

  const handleMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  const renderDefaultContent = () => (
    <ContentArea>
      <EmptyState>
        <IllustrationContainer>
          <Illustration />
        </IllustrationContainer>
        <EmptyStateContent>
          <EmptyStateText>
            <EmptyStateTitle>Opss! Sem dados.</EmptyStateTitle>
            <EmptyStateDescription>
              Clique no botão para começar a usar os benefícios financeiros do
              PsicoManager!
            </EmptyStateDescription>
          </EmptyStateText>
          <PsicoBankButton onClick={onPsicoBankClick}>
            <ButtonText>Ativar o PsicoBank</ButtonText>
          </PsicoBankButton>
        </EmptyStateContent>
      </EmptyState>
    </ContentArea>
  );

  return (
    <LayoutContainer className={className} data-testid={dataTestId}>
      <Navbar onMenuToggle={handleMenuToggle} />

      <Sidebar
        items={sidebarItems}
        onItemClick={handleSidebarClick}
        isOpen={isMobileMenuOpen}
        onClose={handleMobileMenuClose}
      />

      <MainContent>{children || renderDefaultContent()}</MainContent>
    </LayoutContainer>
  );
};
