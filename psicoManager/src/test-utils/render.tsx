import { render, type RenderOptions } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import type { ReactElement, ReactNode } from 'react';
import { theme } from '@/styles/theme';

const AllTheProviders = ({ children }: { children: ReactNode }) => {
  return (
    <ThemeProvider theme={theme}>
      {children}
    </ThemeProvider>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => render(ui, { wrapper: AllTheProviders, ...options });

export * from '@testing-library/react';
export { customRender as render };
