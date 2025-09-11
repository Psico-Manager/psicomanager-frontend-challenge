declare module 'react-quill' {
  import { Component, RefObject } from 'react';

  interface ReactQuillProps {
    value?: string;
    onChange?: (value: string) => void;
    modules?: any;
    theme?: string;
    placeholder?: string;
    readOnly?: boolean;
    style?: React.CSSProperties;
    className?: string;
  }

  class ReactQuill extends Component<ReactQuillProps> {
    getEditor(): any;
  }
  
  export default ReactQuill;
}

declare module 'react-quill/dist/quill.snow.css';
