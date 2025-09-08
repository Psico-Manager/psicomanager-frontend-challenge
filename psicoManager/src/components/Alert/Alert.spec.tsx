import { render, screen } from '@/test-utils';
import { describe, it, expect } from 'vitest';
import { AlertBox } from './index';

describe('AlertBox', () => {
  const mockList = [
    'First item',
    'Second item',
    'Third item'
  ];

  it('should render with title', () => {
    render(<AlertBox title="Test Alert" />);
    
    expect(screen.getByText('Test Alert')).toBeInTheDocument();
  });

  it('should render with title and list', () => {
    render(<AlertBox title="Alert with List" list={mockList} />);
    
    expect(screen.getByText('Alert with List')).toBeInTheDocument();
    expect(screen.getByText('First item')).toBeInTheDocument();
    expect(screen.getByText('Second item')).toBeInTheDocument();
    expect(screen.getByText('Third item')).toBeInTheDocument();
  });

  it('should render list items correctly', () => {
    render(<AlertBox title="Test" list={mockList} />);
    
    const listItems = screen.getAllByRole('listitem');
    expect(listItems).toHaveLength(3);
    
    listItems.forEach((item, index) => {
      expect(item).toHaveTextContent(mockList[index]);
    });
  });

  it('should render without list when not provided', () => {
    render(<AlertBox title="Title Only" />);
    
    expect(screen.getByText('Title Only')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('should render with empty list', () => {
    render(<AlertBox title="Empty List" list={[]} />);
    
    expect(screen.getByText('Empty List')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('should have proper structure', () => {
    const { container } = render(<AlertBox title="Structured Alert" list={mockList} />);

    expect(screen.getByText('Structured Alert')).toBeInTheDocument();

    const list = screen.getByRole('list');
    expect(list).toBeInTheDocument();

    const alertContainer = container.firstChild as HTMLElement;
    expect(alertContainer).toBeTruthy();
    expect(alertContainer.className).toMatch(/^sc-/);
  });

  it('should handle long titles', () => {
    const longTitle = 'This is a very long title that should still be displayed correctly in the alert box component';
    render(<AlertBox title={longTitle} />);
    
    expect(screen.getByText(longTitle)).toBeInTheDocument();
  });

  it('should handle long list items', () => {
    const longItems = [
      'This is a very long list item that contains a lot of text to test how the component handles lengthy content',
      'Another long item with extensive details that should wrap properly within the alert box'
    ];
    
    render(<AlertBox title="Long Items" list={longItems} />);
    
    longItems.forEach(item => {
      expect(screen.getByText(item)).toBeInTheDocument();
    });
  });

  it('should render with single list item', () => {
    render(<AlertBox title="Single Item" list={['Only item']} />);
    
    expect(screen.getByText('Single Item')).toBeInTheDocument();
    expect(screen.getByText('Only item')).toBeInTheDocument();
    
    const listItems = screen.getAllByRole('listitem');
    expect(listItems).toHaveLength(1);
  });

  it('should have proper accessibility structure', () => {
    render(<AlertBox title="Accessible Alert" list={mockList} />);

    expect(screen.getByText('Accessible Alert')).toBeInTheDocument();

    const list = screen.getByRole('list');
    expect(list).toBeInTheDocument();

    const listItems = screen.getAllByRole('listitem');
    expect(listItems).toHaveLength(mockList.length);
  });

  it('should handle special characters in title and list', () => {
    const specialTitle = 'Alert with "quotes" & symbols!';
    const specialItems = [
      'Item with <tags>',
      'Item with & ampersands',
      'Item with "quotes"'
    ];
    
    render(<AlertBox title={specialTitle} list={specialItems} />);
    
    expect(screen.getByText(specialTitle)).toBeInTheDocument();
    specialItems.forEach(item => {
      expect(screen.getByText(item)).toBeInTheDocument();
    });
  });
});
