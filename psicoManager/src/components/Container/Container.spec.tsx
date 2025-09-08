import { render, screen } from '@/test-utils';
import { describe, it, expect } from 'vitest';
import { Container, ContainerContent, ContainerLayout } from './index';

describe('Container', () => {
  it('should render children', () => {
    render(
      <Container>
        <div>Test content</div>
      </Container>
    );
    
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('should render without layout wrapper by default', () => {
    render(
      <Container data-testid="container">
        <div>Content</div>
      </Container>
    );
    
    const container = screen.getByTestId('container');
    expect(container).toBeInTheDocument();
    expect(container.tagName).toBe('DIV');
  });

  it('should render with layout wrapper when withLayout is true', () => {
    render(
      <Container withLayout data-testid="inner-container">
        <div>Content with layout</div>
      </Container>
    );
    
    const innerContainer = screen.getByTestId('inner-container');
    expect(innerContainer).toBeInTheDocument();
    expect(innerContainer.parentElement).toBeInTheDocument();
    expect(screen.getByText('Content with layout')).toBeInTheDocument();
  });

  it('should apply custom padding', () => {
    render(
      <Container padding="2rem" data-testid="custom-padding">
        <div>Custom padding content</div>
      </Container>
    );
    
    const container = screen.getByTestId('custom-padding');
    expect(container).toHaveStyle('padding: 2rem');
  });

  it('should apply default padding when not specified', () => {
    render(
      <Container data-testid="default-padding">
        <div>Default padding content</div>
      </Container>
    );
    
    const container = screen.getByTestId('default-padding');
    expect(container).toHaveStyle('padding: 1rem');
  });

  it('should apply custom className', () => {
    render(
      <Container className="custom-class" data-testid="custom-class">
        <div>Custom class content</div>
      </Container>
    );
    
    const container = screen.getByTestId('custom-class');
    expect(container).toHaveClass('custom-class');
  });

  it('should handle multiple children', () => {
    render(
      <Container>
        <div>First child</div>
        <div>Second child</div>
        <span>Third child</span>
      </Container>
    );
    
    expect(screen.getByText('First child')).toBeInTheDocument();
    expect(screen.getByText('Second child')).toBeInTheDocument();
    expect(screen.getByText('Third child')).toBeInTheDocument();
  });

  it('should support complex nested content', () => {
    render(
      <Container>
        <div>
          <h1>Title</h1>
          <p>Description</p>
          <button>Action</button>
        </div>
      </Container>
    );
    
    expect(screen.getByRole('heading', { name: 'Title' })).toBeInTheDocument();
    expect(screen.getByText('Description')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument();
  });

  describe('Backward Compatibility', () => {
    it('should support ContainerContent (deprecated)', () => {
      render(
        <ContainerContent>
          <div>Legacy content</div>
        </ContainerContent>
      );
      
      expect(screen.getByText('Legacy content')).toBeInTheDocument();
    });

    it('should support ContainerLayout (deprecated)', () => {
      render(
        <ContainerLayout>
          <div>Legacy layout content</div>
        </ContainerLayout>
      );
      
      expect(screen.getByText('Legacy layout content')).toBeInTheDocument();
    });

    it('should render ContainerLayout with layout wrapper', () => {
      render(
        <ContainerLayout>
          <div data-testid="layout-content">Layout content</div>
        </ContainerLayout>
      );
      
      const content = screen.getByTestId('layout-content');
      expect(content).toBeInTheDocument();

      expect(content.parentElement?.parentElement).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty children', () => {
      render(<Container data-testid="empty-container">{null}</Container>);
      
      const container = screen.getByTestId('empty-container');
      expect(container).toBeInTheDocument();
      expect(container).toBeEmptyDOMElement();
    });

    it('should handle string children', () => {
      render(<Container>Just a string</Container>);
      
      expect(screen.getByText('Just a string')).toBeInTheDocument();
    });

    it('should handle number children', () => {
      render(<Container>{42}</Container>);
      
      expect(screen.getByText('42')).toBeInTheDocument();
    });

      it('should handle mixed content types', () => {
        render(
          <Container>
            <span>String content</span>
            {123}
            <div>Element content</div>
          </Container>
        );
        
        expect(screen.getByText('String content')).toBeInTheDocument();
        expect(screen.getByText('123')).toBeInTheDocument();
        expect(screen.getByText('Element content')).toBeInTheDocument();
      });
  });

  describe('Styling', () => {
    it('should maintain consistent styling structure', () => {
      render(
        <Container data-testid="styled-container">
          <div>Styled content</div>
        </Container>
      );
      
      const container = screen.getByTestId('styled-container');

      expect(container.className).toMatch(/^sc-/);
    });

    it('should combine custom className with styled-components classes', () => {
      render(
        <Container className="my-custom-class" data-testid="combined-classes">
          <div>Combined classes content</div>
        </Container>
      );
      
      const container = screen.getByTestId('combined-classes');

      expect(container.className).toMatch(/^sc-/);
      expect(container).toHaveClass('my-custom-class');
    });
  });
});
