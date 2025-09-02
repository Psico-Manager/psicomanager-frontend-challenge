"use client";
import React, { useEffect } from "react";
import styled from "styled-components";
import { colorPalette } from "@/constants/color-palette";

export type FlagType = "success" | "error";

interface FlagProps {
  type: FlagType;
  title: string;
  message: string;
  onClose?: () => void;
  autoCloseMs?: number;
}

const FlagWrapper = styled.div<{ $type: FlagType }>`
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 2000;
  min-width: 320px;
  max-width: 420px;
  background-color: ${({ $type }) =>
    $type === "success"
      ? "#E8F8EE"
      : "#FDECEA"};
  border-left: 6px solid
    ${({ $type }) => ($type === "success" ? "#28A745" : "#F44336")};
  border-radius: 8px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  padding: 16px 20px;
  display: flex;
  gap: 12px;
`;

const Icon = styled.div<{ $type: FlagType }>`
  flex: 0 0 20px;
  height: 20px;
  margin-top: 2px;
  color: ${({ $type }) => ($type === "success" ? "#28A745" : "#F44336")};
`;

const Content = styled.div`
  flex: 1;
`;

const Title = styled.div`
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-weight: 700;
  font-size: 16px;
  color: ${colorPalette.neutral["90"]};
  margin-bottom: 4px;
`;

const Message = styled.div`
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-weight: 400;
  font-size: 14px;
  color: ${colorPalette.neutral["80"]};
`;

export default function Flag({ type, title, message, onClose, autoCloseMs = 3000 }: FlagProps) {
  useEffect(() => {
    if (!autoCloseMs) return;
    const id = setTimeout(() => onClose?.(), autoCloseMs);
    return () => clearTimeout(id);
  }, [autoCloseMs, onClose]);

  return (
    <FlagWrapper $type={type} role="status" aria-live="polite">
      <Icon $type={type}>
        {type === "success" ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm-1.2 17.1l-4.8-4.8 1.7-1.7 3.1 3.1 6.5-6.5 1.7 1.7-8.2 8.2z" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
          </svg>
        )}
      </Icon>
      <Content>
        <Title>{title}</Title>
        <Message>{message}</Message>
      </Content>
    </FlagWrapper>
  );
}

