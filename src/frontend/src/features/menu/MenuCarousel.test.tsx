import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { menuItems } from '../../services/menuItems';
import { MenuCarousel } from './MenuCarousel';

describe('MenuCarousel', () => {
  it('renders the western menu items and navigation controls', () => {
    render(<MenuCarousel items={menuItems} />);

    expect(screen.getByLabelText('可水平瀏覽的招牌菜單')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '向左瀏覽菜單' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '向右瀏覽菜單' })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(5);
    expect(screen.getByText('牛仔肋眼牛排')).toBeInTheDocument();
  });
});
