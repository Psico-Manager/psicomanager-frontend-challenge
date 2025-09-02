"use client";
import { useState } from "react";
import styled from "styled-components";
import { colorPalette } from "@/constants/color-palette";
import Sidebar, {
  PainelIcon,
  ClientesIcon,
  AgendaIcon,
  FinanceiroIcon,
  RelatoriosIcon,
  MarketingIcon,
  ConfigIcon,
  ClinicaIcon,
} from "@/components/sidebar";
import Typography from "@/components/typography";
import RobotIcon from "../../public/SvgCoponent/robot-icon";
import PsicoBankModal from "@/components/psico-bank-modal";
import Flag, { FlagType } from "@/components/flag";

const DashboardLayout = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: ${colorPalette.neutral["05"]};
`;

const MainContent = styled.main`
  margin-left: 90px;
  flex: 1;
  padding: 40px;
  background-color: ${colorPalette.neutral["00"]};
`;

const WelcomeSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 500px;
  text-align: center;
  gap: 20px;
`;

const ActionButton = styled.button`
  background-color: ${colorPalette.main.primary["00"]};
  color: ${colorPalette.neutral["00"]};
  border: none;
  border-radius: 8px;
  padding: 12px 32px;
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${colorPalette.main.primary["30"]};
  }

  &:active {
    transform: scale(0.98);
  }
`;

export default function Home() {
  const [activeSection, setActiveSection] = useState("financeiro");
  const [isPsicoBankModalOpen, setIsPsicoBankModalOpen] = useState(false);
  const [flag, setFlag] = useState<{
    type: FlagType;
    title: string;
    message: string;
  } | null>(null);

  const showFlag = (type: FlagType, title: string, message: string) => {
    setFlag({ type, title, message });
  };

  const sidebarItems = [
    {
      id: "painel",
      label: "Painel",
      icon: <PainelIcon />,
      isActive: activeSection === "painel",
    },
    {
      id: "clientes",
      label: "Clientes",
      icon: <ClientesIcon />,
      isActive: activeSection === "clientes",
    },
    {
      id: "agenda",
      label: "Agenda",
      icon: <AgendaIcon />,
      isActive: activeSection === "agenda",
    },
    {
      id: "financeiro",
      label: "Financeiro",
      icon: <FinanceiroIcon />,
      isActive: activeSection === "financeiro",
    },
    {
      id: "relatorios",
      label: "Relatórios",
      icon: <RelatoriosIcon />,
      isActive: activeSection === "relatorios",
    },
    {
      id: "marketing",
      label: "Marketing",
      icon: <MarketingIcon />,
      isActive: activeSection === "marketing",
    },
    {
      id: "configuracao",
      label: "Configuração",
      icon: <ConfigIcon />,
      isActive: activeSection === "configuracao",
    },
    {
      id: "minha-clinica",
      label: "Minha clínica",
      icon: <ClinicaIcon />,
      isActive: activeSection === "minha-clinica",
    },
  ];

  const handleSidebarClick = (itemId: string) => {
    setActiveSection(itemId);
    console.log(`Navegando para: ${itemId}`);
  };

  const renderContent = () => {
    switch (activeSection) {
      case "financeiro":
        return (
          <WelcomeSection>
            <RobotIcon />
            <Typography text="Olá!" fontSize={14} fontWeight={700} />
            <div style={{ minWidth: 200 }}>
              <Typography
                text="Clique no botão para começar a"
                fontSize={16}
                fontWeight={400}
              />
              <Typography
                text="usar os benefícios financeiros do PsicoManager!"
                fontSize={16}
                fontWeight={400}
              />
            </div>
            <ActionButton onClick={() => setIsPsicoBankModalOpen(true)}>
              Ativar o PsicoBank
            </ActionButton>
            {flag && (
              <Flag
                type={flag.type}
                title={flag.title}
                message={flag.message}
                onClose={() => setFlag(null)}
                autoCloseMs={3000}
              />
            )}
          </WelcomeSection>
        );
      case "clientes":
        return (
          <div>
            <Typography text="Clientes" fontSize={28} fontWeight={700} />
            <Typography
              text="Gerencie seus clientes aqui."
              fontSize={16}
              fontWeight={400}
            />
          </div>
        );
      case "agenda":
        return (
          <div>
            <Typography text="Agenda" fontSize={28} fontWeight={700} />
            <Typography
              text="Visualize e gerencie seus agendamentos."
              fontSize={16}
              fontWeight={400}
            />
          </div>
        );
      case "painel":
        return (
          <div>
            <Typography text="Financeiro" fontSize={28} fontWeight={700} />
            <Typography
              text="Controle suas finanças e faturamento."
              fontSize={16}
              fontWeight={400}
            />
          </div>
        );
      case "relatorios":
        return (
          <div>
            <Typography text="Relatórios" fontSize={28} fontWeight={700} />
            <Typography
              text="Analise relatórios e métricas da clínica."
              fontSize={16}
              fontWeight={400}
            />
          </div>
        );
      case "marketing":
        return (
          <div>
            <Typography text="Marketing" fontSize={28} fontWeight={700} />
            <Typography
              text="Gerencie campanhas e estratégias de marketing."
              fontSize={16}
              fontWeight={400}
            />
          </div>
        );
      case "configuracao":
        return (
          <div>
            <Typography text="Configuração" fontSize={28} fontWeight={700} />
            <Typography
              text="Ajuste as configurações do sistema."
              fontSize={16}
              fontWeight={400}
            />
          </div>
        );
      case "minha-clinica":
        return (
          <div>
            <Typography text="Minha Clínica" fontSize={28} fontWeight={700} />
            <Typography
              text="Informações e configurações da sua clínica."
              fontSize={16}
              fontWeight={400}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      <Sidebar items={sidebarItems} onItemClick={handleSidebarClick} />
      <MainContent>{renderContent()}</MainContent>
      <PsicoBankModal
        isOpen={isPsicoBankModalOpen}
        onClose={() => setIsPsicoBankModalOpen(false)}
        showFlag={showFlag}
      />
    </DashboardLayout>
  );
}
