import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MtkCard } from '../public-api';

const meta: Meta<MtkCard> = {
  title: 'Card',
  component: MtkCard,
  tags: ['autodocs'],
  render: () => ({
    template: `<mtk-card><h2>Account summary</h2><p>Read-only details about the account.</p></mtk-card>`,
  }),
};

export default meta;

type Story = StoryObj<MtkCard>;

export const Default: Story = {};
