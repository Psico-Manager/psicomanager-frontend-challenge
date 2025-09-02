"use client";
import React, { useEffect, useMemo, useRef } from "react";
import styled from "styled-components";
import { colorPalette } from "@/constants/color-palette";
import type Quill from "quill";

interface QuillEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const EditorContainer = styled.div`
  .ql-editor {
    min-height: 120px;
    font-family: var(--font-roboto), "Roboto", sans-serif;
    font-size: 14px;
    line-height: 1.5;
    color: ${colorPalette.neutral["90"]};
  }

  .ql-toolbar {
    border-top: 1px solid ${colorPalette.neutral["30"]};
    border-left: 1px solid ${colorPalette.neutral["30"]};
    border-right: 1px solid ${colorPalette.neutral["30"]};
    border-bottom: 1px solid ${colorPalette.neutral["20"]};
    border-radius: 4px 4px 0 0;
    background-color: ${colorPalette.neutral["05"]};
  }

  .ql-container {
    border-left: 1px solid ${colorPalette.neutral["30"]};
    border-right: 1px solid ${colorPalette.neutral["30"]};
    border-bottom: 1px solid ${colorPalette.neutral["30"]};
    border-radius: 0 0 4px 4px;
    background-color: ${colorPalette.neutral["00"]};
  }

  .ql-editor.ql-blank::before {
    color: ${colorPalette.neutral["50"]};
    font-style: italic;
  }

  .ql-toolbar .ql-stroke {
    fill: none;
    stroke: ${colorPalette.neutral["90"]};
  }

  .ql-toolbar .ql-fill {
    fill: ${colorPalette.neutral["90"]};
    stroke: none;
  }

  #quill-toolbar .ql-undo,
  #quill-toolbar .ql-redo {
    color: ${colorPalette.neutral["90"]};
  }

  .ql-toolbar .ql-picker {
    color: ${colorPalette.neutral["70"]};
  }

  .ql-toolbar button:hover {
    color: ${colorPalette.main.primary["00"]};
    background-color: ${colorPalette.neutral["10"]};
  }

  .ql-toolbar button.ql-active {
    color: ${colorPalette.main.primary["00"]};
    background-color: ${colorPalette.main.primary["10"]};
  }

  .ql-toolbar button.ql-active .ql-stroke {
    stroke: ${colorPalette.main.primary["00"]};
  }

  .ql-toolbar button.ql-active .ql-fill {
    fill: ${colorPalette.main.primary["00"]};
  }

  #quill-toolbar .ql-undo::before {
    content: "↶";
  }
  #quill-toolbar .ql-redo::before {
    content: "↷";
  }

  #quill-toolbar .ql-header .ql-picker-label::before {
    content: "Formatos";
  }
`;

const EditorPlaceholder = styled.div`
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${colorPalette.neutral["30"]};
  border-radius: 4px;
  background-color: ${colorPalette.neutral["05"]};
  color: ${colorPalette.neutral["50"]};
  font-family: var(--font-roboto), "Roboto", sans-serif;
  font-size: 14px;
  font-style: italic;
`;

export default function QuillEditor({
  value,
  onChange,
  placeholder = "Digite sua mensagem aqui...",
}: QuillEditorProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const quillRef = useRef<Quill | null>(null);

  const sizeWhitelist = useMemo(
    () => ["11px", "12px", "14px", "16px", "18px", "24px"],
    []
  );

  useEffect(() => {
    let mounted = true;
    let q: Quill | null = null;
    let changeHandler:
      | ((delta: unknown, oldDelta: unknown, source: string) => void)
      | null = null;

    (async () => {
      if (!containerRef.current) return;
      const toolbarEl = document.getElementById("quill-toolbar");
      if (!toolbarEl) return;

      const Quill = (await import("quill")).default;

      const SizeStyle = Quill.import("attributors/style/size");
      SizeStyle.whitelist = sizeWhitelist;
      Quill.register(SizeStyle, true);

      if (!mounted) return;
      q = new Quill(containerRef.current, {
        theme: "snow",
        placeholder,
        modules: {
          toolbar: {
            container: toolbarEl,
            handlers: {
              undo: function (this: any) {
                this.quill.history.undo();
              },
              redo: function (this: any) {
                this.quill.history.redo();
              },
            },
          },
          history: { delay: 1000, maxStack: 100, userOnly: true },
        },
        formats: [
          "header",
          "size",
          "bold",
          "italic",
          "underline",
          "align",
          "list",
          "indent",
          "link",
          "clean",
        ],
      });
      quillRef.current = q;

      if (value) {
        q.clipboard.dangerouslyPasteHTML(value);
      }

      changeHandler = () => {
        const html =
          (containerRef.current?.querySelector(".ql-editor") as HTMLElement)
            ?.innerHTML || "";
        onChange(html);
      };
      q.on("text-change", changeHandler);
    })();

    return () => {
      mounted = false;
      if (q && changeHandler) {
        q.off("text-change", changeHandler);
      }
      quillRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sizeWhitelist, placeholder]);

  useEffect(() => {
    const editorHtml =
      (containerRef.current?.querySelector(".ql-editor") as HTMLElement)
        ?.innerHTML ?? "";
    if (quillRef.current && value != null && value !== editorHtml) {
      quillRef.current.clipboard.dangerouslyPasteHTML(value);
    }
  }, [value]);

  return (
    <EditorContainer>
      <div id="quill-toolbar">
        <span className="ql-formats">
          <button className="ql-undo" type="button" />
          <button className="ql-redo" type="button" />
        </span>
        <span className="ql-formats">
          <select className="ql-header" defaultValue="">
            <option value="1">Título 1</option>
            <option value="2">Título 2</option>
            <option value="3">Título 3</option>
            <option value="4">Título 4</option>
            <option value="5">Título 5</option>
            <option value="6">Título 6</option>
            <option value="">Normal</option>
          </select>
          <select className="ql-size" defaultValue="11px">
            <option value="11px">11</option>
            <option value="12px">12</option>
            <option value="14px">14</option>
            <option value="16px">16</option>
            <option value="18px">18</option>
            <option value="24px">24</option>
          </select>
        </span>
        <span className="ql-formats">
          <button className="ql-bold" />
          <button className="ql-italic" />
          <button className="ql-underline" />
          <select className="ql-align" defaultValue="">
            <option value=""></option>
            <option value="center"></option>
            <option value="right"></option>
            <option value="justify"></option>
          </select>
        </span>
        <span className="ql-formats">
          <button className="ql-list" value="ordered" />
          <button className="ql-list" value="bullet" />
          <button className="ql-indent" value="-1" />
          <button className="ql-indent" value="+1" />
        </span>
        <span className="ql-formats">
          <button className="ql-link" />
          <button className="ql-clean" />
        </span>
      </div>

      <div ref={containerRef} />
    </EditorContainer>
  );
}
