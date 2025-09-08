import { render, screen } from '@/test-utils';
import { describe, it, expect } from 'vitest';
import { Avatar } from './index';

describe('Avatar', () => {
  it('should render with default props', () => {
    render(<Avatar />);
    
    const avatar = screen.getByRole('img');
    expect(avatar).toBeInTheDocument();
  });

  it('should render with custom size', () => {
    render(<Avatar size={50} />);
    
    const avatar = screen.getByRole('img');
    expect(avatar).toBeInTheDocument();
    expect(avatar).toHaveStyle('width: 50px');
    expect(avatar).toHaveStyle('height: 50px');
  });

  it('should render with custom source', () => {
    const customSrc = 'https://example.com/avatar.jpg';
    render(<Avatar src={customSrc} />);
    
    const avatar = screen.getByRole('img');
    expect(avatar).toHaveAttribute('src', customSrc);
  });

  it('should render with alt text', () => {
    const altText = 'User Avatar';
    render(<Avatar alt={altText} />);
    
    const avatar = screen.getByRole('img');
    expect(avatar).toHaveAttribute('alt', altText);
  });

  it('should have default alt text when not provided', () => {
    render(<Avatar />);
    
    const avatar = screen.getByRole('img');
    expect(avatar).toHaveAttribute('alt');
  });

  it('should handle missing image gracefully', () => {
    render(<Avatar src="invalid-url.jpg" />);
    
    const avatar = screen.getByRole('img');
    expect(avatar).toBeInTheDocument();
  });

  it('should apply custom className', () => {
    const { container } = render(<Avatar className="custom-avatar" />);
    
    const avatarContainer = container.firstChild as HTMLElement;
    expect(avatarContainer).toHaveClass('custom-avatar');
  });

  it('should have proper styling structure', () => {
    render(<Avatar />);
    
    const avatar = screen.getByRole('img');

    expect(avatar.className).toMatch(/^sc-/);

    expect(avatar).toHaveStyle('border-radius: 50%');
  });

  it('should handle different sizes correctly', () => {
    const sizes = [20, 30, 40, 60, 80];
    
    sizes.forEach(size => {
      const { unmount } = render(<Avatar size={size} />);
      
      const avatar = screen.getByRole('img');
      expect(avatar).toHaveStyle(`width: ${size}px`);
      expect(avatar).toHaveStyle(`height: ${size}px`);
      
      unmount();
    });
  });

  it('should maintain aspect ratio', () => {
    render(<Avatar size={100} />);
    
    const avatar = screen.getByRole('img');
    expect(avatar).toHaveStyle('width: 100px');
    expect(avatar).toHaveStyle('height: 100px');
  });

  it('should be accessible', () => {
    render(<Avatar alt="John Doe Profile Picture" />);
    
    const avatar = screen.getByRole('img');
    expect(avatar).toHaveAttribute('alt', 'John Doe Profile Picture');
  });
});
