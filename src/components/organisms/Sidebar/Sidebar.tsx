import React from "react";
import styled from "styled-components";
import type { SidebarProps } from "./Sidebar.types";
import { Icon } from "../../atoms/Icon";
import { colors } from "../../../styles/tokens/colors";

const SidebarOverlay = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 40;
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  visibility: ${({ $isOpen }) => ($isOpen ? 'visible' : 'hidden')};
  transition: opacity 0.3s ease, visibility 0.3s ease;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const SidebarContainer = styled.aside<{ $isOpen: boolean }>`
  position: fixed;
  top: 45px;
  left: 0;
  z-index: 50;

  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 4px;
  gap: 4px;

  width: 90px;
  height: calc(100vh - 45px);

  background: ${colors.neutral00};
  border-right: 1px solid ${colors.neutral40};
  box-sizing: border-box;

  /* Mobile: slide animation */
  transform: ${({ $isOpen }) => ($isOpen ? 'translateX(0)' : 'translateX(-100%)')};
  transition: transform 0.3s ease;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: flex;
    top: 49px;
    height: calc(100vh - 49px);
    transform: translateX(0);
    transition: none;
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: flex;
    top: 56px;
    height: calc(100vh - 56px);
  }
`;

const SidebarOption = styled.button<{ $isActive: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;

  width: 80px;
  height: 62px;
  padding: 12px 16px;

  background: ${({ $isActive }) =>
    $isActive ? colors.primary00 : "transparent"};
  border: none;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s ease;

  /* Remove tap highlight on mobile */
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  -khtml-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;

  &:active {
    background: ${({ $isActive }) =>
      $isActive ? colors.primary00 : colors.primary10};
    transform: none !important;
  }

  &:focus {
    outline: none;
  }

  &:hover {
    background: ${({ $isActive }) =>
      $isActive ? colors.primary00 : colors.primary10};

    .sidebar-icon {
      color: ${({ $isActive }) =>
        $isActive ? colors.neutral00 : colors.primary30} !important;
    }

    .sidebar-text {
      color: ${({ $isActive }) =>
        $isActive ? colors.neutral00 : colors.primary30} !important;
    }
  }
`;

const OptionText = styled.span<{ $isActive: boolean }>`
  font-family: "Roboto", sans-serif;
  font-weight: 400;
  font-size: 11px;
  line-height: 16px;
  text-align: center;
  color: ${({ $isActive }) =>
    $isActive ? colors.neutral00 : colors.neutral80};
  white-space: nowrap;
  transition: color 0.2s ease;
`;

const defaultSidebarItems = [
  {
    id: "painel",
    label: "Painel",
    icon: "gauge",
    active: false,
  },
  {
    id: "clientes",
    label: "Clientes",
    icon: "users",
    active: false,
  },
  {
    id: "agenda",
    label: "Agenda",
    icon: "calendar",
    active: false,
  },
  {
    id: "financeiro",
    label: "Financeiro",
    icon: "money",
    active: true,
  },
  {
    id: "relatorios",
    label: "Relatórios",
    icon: "fileLines",
    active: false,
  },
  {
    id: "marketing",
    label: "Marketing",
    icon: "bullhorn",
    active: false,
  },
  {
    id: "configuracao",
    label: "Configuração",
    icon: "gear",
    active: false,
  },
  {
    id: "minha-clinica",
    label: "Minha clínica",
    icon: "building",
    active: false,
  },
];

export const Sidebar: React.FC<SidebarProps> = ({
  items = defaultSidebarItems,
  onItemClick,
  isOpen = false,
  onClose,
  className,
  id,
  "data-testid": dataTestId,
}) => {
  const handleItemClick = (itemId: string) => {
    if (onItemClick) {
      onItemClick(itemId);
    }
  };

  const handleOverlayClick = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      <SidebarOverlay $isOpen={isOpen} onClick={handleOverlayClick} />
      
      {/* Sidebar */}
      <SidebarContainer 
        className={className} 
        id={id} 
        data-testid={dataTestId}
        $isOpen={isOpen}
      >
        {items.map((item) => (
          <SidebarOption
            key={item.id}
            $isActive={item.active}
            onClick={() => handleItemClick(item.id)}
            data-testid={`sidebar-option-${item.id}`}
          >
            <Icon
              name={item.icon as any}
              size="medium"
              color={item.active ? colors.neutral00 : colors.neutral80}
              className="sidebar-icon"
            />
            <OptionText $isActive={item.active} className="sidebar-text">
              {item.label}
            </OptionText>
          </SidebarOption>
        ))}
      </SidebarContainer>
    </>
  );
};
