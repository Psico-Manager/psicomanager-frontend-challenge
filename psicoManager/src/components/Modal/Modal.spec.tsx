import { render, screen, fireEvent, waitFor } from '@/test-utils';
import { describe, it, expect, vi } from 'vitest';
import { CenteredDialog as Modal } from './index';

vi.mock('@/hooks/useFocusTrap', () => ({
  useFocusTrap: vi.fn(() => ({ current: null })),
}));

describe('Modal', () => {
  it('should render when isOpen is true', () => {
    render(
      <Modal isOpen={true} setIsOpen={() => {}}>
        <div>Modal content</div>
      </Modal>
    );
    
    expect(screen.getByText('Modal content')).toBeInTheDocument();
  });

  it('should not render when isOpen is false', () => {
    render(
      <Modal isOpen={false} setIsOpen={() => {}}>
        <div>Modal content</div>
      </Modal>
    );
    
    expect(screen.queryByText('Modal content')).not.toBeInTheDocument();
  });

  it('should call setIsOpen when overlay is clicked', () => {
    const setIsOpen = vi.fn();
    render(
      <Modal isOpen={true} setIsOpen={setIsOpen}>
        <div>Modal content</div>
      </Modal>
    );
    
    const overlay = screen.getByTestId('modal-overlay');
    fireEvent.click(overlay);
    
    expect(setIsOpen).toHaveBeenCalledWith(false);
  });

  it('should not close when modal content is clicked', () => {
    const setIsOpen = vi.fn();
    render(
      <Modal isOpen={true} setIsOpen={setIsOpen}>
        <div>Modal content</div>
      </Modal>
    );
    
    const content = screen.getByText('Modal content');
    fireEvent.click(content);
    
    expect(setIsOpen).not.toHaveBeenCalled();
  });

  it('should close when Escape key is pressed', () => {
    const setIsOpen = vi.fn();
    render(
      <Modal isOpen={true} setIsOpen={setIsOpen}>
        <div>Modal content</div>
      </Modal>
    );
    
    fireEvent.keyDown(document, { key: 'Escape' });
    
    expect(setIsOpen).toHaveBeenCalledWith(false);
  });

  it('should not close on Escape when closeOnEscape is false', () => {
    const setIsOpen = vi.fn();
    render(
      <Modal isOpen={true} setIsOpen={setIsOpen} closeOnEscape={false}>
        <div>Modal content</div>
      </Modal>
    );
    
    fireEvent.keyDown(document, { key: 'Escape' });
    
    expect(setIsOpen).not.toHaveBeenCalled();
  });

  it('should not close on overlay click when closeOnOverlayClick is false', () => {
    const setIsOpen = vi.fn();
    render(
      <Modal isOpen={true} setIsOpen={setIsOpen} closeOnOverlayClick={false}>
        <div>Modal content</div>
      </Modal>
    );
    
    const overlay = screen.getByTestId('modal-overlay');
    fireEvent.click(overlay);
    
    expect(setIsOpen).not.toHaveBeenCalled();
  });

  it('should have proper accessibility attributes', () => {
    render(
      <Modal isOpen={true} setIsOpen={() => {}}>
        <div>Modal content</div>
      </Modal>
    );
    
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('tabindex', '-1');
  });

  it('should support custom aria-label', () => {
    render(
      <Modal isOpen={true} setIsOpen={() => {}} aria-label="Custom modal">
        <div>Modal content</div>
      </Modal>
    );
    
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-label', 'Custom modal');
  });

  it('should support custom aria-labelledby', () => {
    render(
      <Modal isOpen={true} setIsOpen={() => {}} aria-labelledby="modal-title">
        <h2 id="modal-title">Modal Title</h2>
        <div>Modal content</div>
      </Modal>
    );
    
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-labelledby', 'modal-title');
  });

  it('should support custom aria-describedby', () => {
    render(
      <Modal isOpen={true} setIsOpen={() => {}} aria-describedby="modal-description">
        <div id="modal-description">Modal description</div>
        <div>Modal content</div>
      </Modal>
    );
    
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-describedby', 'modal-description');
  });

  it('should handle animation states', async () => {
    const { rerender } = render(
      <Modal isOpen={false} setIsOpen={() => {}}>
        <div>Modal content</div>
      </Modal>
    );

    rerender(
      <Modal isOpen={true} setIsOpen={() => {}}>
        <div>Modal content</div>
      </Modal>
    );
    
    await waitFor(() => {
      expect(screen.getByText('Modal content')).toBeInTheDocument();
    });
  });

  it('should prevent body scroll when open', () => {
    render(
      <Modal isOpen={true} setIsOpen={() => {}}>
        <div>Modal content</div>
      </Modal>
    );
    
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('should restore body scroll when closed', () => {
    const { rerender } = render(
      <Modal isOpen={true} setIsOpen={() => {}}>
        <div>Modal content</div>
      </Modal>
    );

    rerender(
      <Modal isOpen={false} setIsOpen={() => {}}>
        <div>Modal content</div>
      </Modal>
    );
    
    expect(document.body.style.overflow).toBe('');
  });

  it('should handle multiple children', () => {
    render(
      <Modal isOpen={true} setIsOpen={() => {}}>
        <h2>Modal Title</h2>
        <p>Modal description</p>
        <button>Action</button>
      </Modal>
    );
    
    expect(screen.getByText('Modal Title')).toBeInTheDocument();
    expect(screen.getByText('Modal description')).toBeInTheDocument();
    expect(screen.getByText('Action')).toBeInTheDocument();
  });

  it('should support custom className', () => {
    render(
      <Modal isOpen={true} setIsOpen={() => {}} className="custom-modal">
        <div>Modal content</div>
      </Modal>
    );
    
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveClass('custom-modal');
  });
});
