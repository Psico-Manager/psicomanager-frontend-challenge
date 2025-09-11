import React, { forwardRef, useImperativeHandle, useRef } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

interface QuillEditorProps {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  modules?: any;
  theme?: string;
}

export interface QuillEditorRef {
  getEditor: () => any;
  getSelection: () => any;
  insertText: (index: number, text: string) => void;
}

export const QuillEditor = forwardRef<QuillEditorRef, QuillEditorProps>(
  ({ value, onChange, onBlur, placeholder, modules, theme = "snow" }, ref) => {
    const quillRef = useRef<ReactQuill>(null);

    useImperativeHandle(ref, () => ({
      getEditor: () => quillRef.current?.getEditor(),
      getSelection: () => quillRef.current?.getEditor()?.getSelection(),
      insertText: (index: number, text: string) => {
        const editor = quillRef.current?.getEditor();
        if (editor) {
          editor.insertText(index, text);
        }
      },
    }));

    return (
      <ReactQuill
        ref={quillRef}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        modules={modules}
        theme={theme}
      />
    );
  }
);

QuillEditor.displayName = "QuillEditor";
