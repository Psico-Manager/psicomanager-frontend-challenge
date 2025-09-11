import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";
import type { ToastProps, ToastType } from "./Toast.types";
import { Icon } from "../../atoms/Icon";

const slideIn = keyframes`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

const slideOut = keyframes`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`;

const ToastContainer = styled.div<{
  $type: ToastType;
  $isExiting: boolean;
}>`
  position: fixed;
  top: 45px;
  right: 4px;
  z-index: 1000;

  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  padding: 16px;
  gap: 16px;

  width: 278px;
  height: 105px;

  background: ${({ theme, $type }) => {
    switch ($type) {
      case "success":
        return theme.colors.successLight;
      case "error":
        return theme.colors.errorLight;
      case "warning":
        return theme.colors.warningLight;
      case "information":
        return theme.colors.informationLight;
      default:
        return theme.colors.successLight;
    }
  }};

  border-left: 4px solid
    ${({ theme, $type }) => {
      switch ($type) {
        case "success":
          return theme.colors.successMedium;
        case "error":
          return theme.colors.errorMedium;
        case "warning":
          return theme.colors.warningMedium;
        case "information":
          return theme.colors.informationMedium;
        default:
          return theme.colors.successMedium;
      }
    }};

  box-shadow: ${({ theme }) => theme.shadows.blur32};
  border-radius: 4px;

  animation: ${({ $isExiting }) => ($isExiting ? slideOut : slideIn)} 0.3s
    ease-out;

  @media (max-width: 768px) {
    right: 16px;
    left: 16px;
    width: auto;
    max-width: none;
  }
`;

const ContentFrame = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0px;
  gap: 16px;

  width: 246px;
  height: 52px;

  flex: none;
  order: 0;
  flex-grow: 1;
`;

const IconContainer = styled.div<{ $type: ToastType }>`
  width: 18px;
  height: 18px;
  flex: none;
  order: 0;
  flex-grow: 0;
  color: ${({ theme, $type }) => {
    switch ($type) {
      case "success":
        return theme.colors.successMedium;
      case "error":
        return theme.colors.errorMedium;
      case "warning":
        return theme.colors.warningMedium;
      case "information":
        return theme.colors.informationMedium;
      default:
        return theme.colors.successMedium;
    }
  }};

  svg {
    width: 100%;
    height: 100%;
  }
`;

const TextFrame = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 0px;
  gap: 8px;

  width: 212px;
  height: 52px;

  flex: none;
  order: 1;
  align-self: stretch;
  flex-grow: 1;
`;

const Title = styled.h4<{ $type: ToastType }>`
  width: 212px;
  height: 24px;
  margin: 0;

  font-family: ${({ theme }) => theme.typography.body1Regular.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.body1Regular.fontWeight};
  font-size: ${({ theme }) => theme.typography.body1Regular.fontSize};
  line-height: ${({ theme }) => theme.typography.body1Regular.lineHeight};
  display: flex;
  align-items: center;

  color: ${({ theme, $type }) => {
    switch ($type) {
      case "success":
        return theme.colors.successMedium;
      case "error":
        return theme.colors.errorMedium;
      case "warning":
        return theme.colors.warningMedium;
      case "information":
        return theme.colors.informationMedium;
      default:
        return theme.colors.successMedium;
    }
  }};

  flex: none;
  order: 0;
  align-self: stretch;
  flex-grow: 0;
`;

const Message = styled.p<{ $type: ToastType }>`
  width: 212px;
  height: 20px;
  margin: 0;

  font-family: ${({ theme }) => theme.typography.body2Regular.fontFamily};
  font-style: normal;
  font-weight: ${({ theme }) => theme.typography.body2Regular.fontWeight};
  font-size: ${({ theme }) => theme.typography.body2Regular.fontSize};
  line-height: ${({ theme }) => theme.typography.body2Regular.lineHeight};

  color: ${({ theme, $type }) => {
    switch ($type) {
      case "success":
        return theme.colors.successMedium;
      case "error":
        return theme.colors.errorMedium;
      case "warning":
        return theme.colors.warningMedium;
      case "information":
        return theme.colors.informationMedium;
      default:
        return theme.colors.successMedium;
    }
  }};

  flex: none;
  order: 1;
  align-self: stretch;
  flex-grow: 0;
`;

const getIconName = (type: ToastType) => {
  switch (type) {
    case "success":
      return "checkToast";
    case "error":
      return "errorToast";
    case "warning":
      return "checkToast";
    case "information":
      return "checkToast";
    default:
      return "checkToast";
  }
};

export const Toast: React.FC<ToastProps> = ({
  type = "success",
  title,
  message,
  isVisible = true,
  duration = 3000,
  onClose,
  className,
  "data-testid": dataTestId,
}) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isVisible, duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      onClose?.();
    }, 300);
  };

  if (!isVisible && !isExiting) return null;

  return (
    <ToastContainer
      $type={type}
      $isExiting={isExiting}
      className={className}
      data-testid={dataTestId}
    >
      <ContentFrame>
        <IconContainer $type={type}>
          <Icon name={getIconName(type)} size="medium" color="currentColor" />
        </IconContainer>

        <TextFrame>
          <Title $type={type}>{title}</Title>
          {message && <Message $type={type}>{message}</Message>}
        </TextFrame>
      </ContentFrame>
    </ToastContainer>
  );
};
