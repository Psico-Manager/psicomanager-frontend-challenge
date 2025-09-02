"use client";
import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { colorPalette } from '@/constants/color-palette';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const EditorContainer = styled.div`
  border: 1px solid ${colorPalette.neutral["30"]};
  border-radius: 4px;
  background-color: ${colorPalette.neutral["00"]};
`;

const Toolbar = styled.div`
  display: flex;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid ${colorPalette.neutral["20"]};
  background-color: ${colorPalette.neutral["05"]};
  border-radius: 4px 4px 0 0;
`;

const ToolbarButton = styled.button<{ $active?: boolean }>`
  background-color: ${props => props.$active ? colorPalette.main.primary["10"] : 'transparent'};
  color: ${props => props.$active ? colorPalette.main.primary["00"] : colorPalette.neutral["70"]};
  border: 1px solid ${props => props.$active ? colorPalette.main.primary["20"] : 'transparent'};
  border-radius: 3px;
  padding: 4px 8px;
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: ${colorPalette.neutral["10"]};
  }

  &:active {
    transform: scale(0.95);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 120px;
  padding: 12px;
  border: none;
  border-radius: 0 0 4px 4px;
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 14px;
  line-height: 1.5;
  color: ${colorPalette.neutral["90"]};
  background-color: transparent;
  resize: vertical;

  &:focus {
    outline: none;
  }

  &::placeholder {
    color: ${colorPalette.neutral["50"]};
    font-style: italic;
  }
`;

const PreviewContainer = styled.div`
  min-height: 120px;
  padding: 12px;
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 14px;
  line-height: 1.5;
  color: ${colorPalette.neutral["90"]};
  white-space: pre-wrap;
  
  strong {
    font-weight: 700;
  }
  
  em {
    font-style: italic;
  }
  
  u {
    text-decoration: underline;
  }
`;

const ModeToggle = styled.div`
  display: flex;
  border-left: 1px solid ${colorPalette.neutral["20"]};
  margin-left: 8px;
  padding-left: 8px;
`;

export default function RichTextEditor({ 
  value, 
  onChange, 
  placeholder = "Digite sua mensagem aqui..." 
}: RichTextEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const insertFormatting = (tag: string) => {
    if (!textareaRef.current) return;

    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    
    let formattedText = "";
    
    switch (tag) {
      case 'bold':
        formattedText = `**${selectedText || 'texto em negrito'}**`;
        break;
      case 'italic':
        formattedText = `*${selectedText || 'texto em itálico'}*`;
        break;
      case 'underline':
        formattedText = `__${selectedText || 'texto sublinhado'}__`;
        break;
      default:
        formattedText = selectedText;
    }
    
    const newValue = value.substring(0, start) + formattedText + value.substring(end);
    onChange(newValue);
    
    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + formattedText.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const renderFormattedText = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/__(.*?)__/g, '<u>$1</u>');
  };

  return (
    <EditorContainer>
      <Toolbar>
        <ToolbarButton 
          type="button"
          onClick={() => insertFormatting('bold')}
          title="Negrito"
        >
          <strong>B</strong>
        </ToolbarButton>
        
        <ToolbarButton 
          type="button"
          onClick={() => insertFormatting('italic')}
          title="Itálico"
        >
          <em>I</em>
        </ToolbarButton>
        
        <ToolbarButton 
          type="button"
          onClick={() => insertFormatting('underline')}
          title="Sublinhado"
        >
          <u>U</u>
        </ToolbarButton>
        
        <ModeToggle>
          <ToolbarButton 
            type="button"
            $active={!isPreviewMode}
            onClick={() => setIsPreviewMode(false)}
            title="Editar"
          >
            ✏️
          </ToolbarButton>
          
          <ToolbarButton 
            type="button"
            $active={isPreviewMode}
            onClick={() => setIsPreviewMode(true)}
            title="Visualizar"
          >
            👁️
          </ToolbarButton>
        </ModeToggle>
      </Toolbar>
      
      {isPreviewMode ? (
        <PreviewContainer 
          dangerouslySetInnerHTML={{ 
            __html: renderFormattedText(value) 
          }} 
        />
      ) : (
        <TextArea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </EditorContainer>
  );
}
