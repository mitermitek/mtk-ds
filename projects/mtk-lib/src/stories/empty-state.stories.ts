import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MtkEmptyState } from '../public-api';

const meta: Meta<MtkEmptyState> = {
  title: 'EmptyState',
  component: MtkEmptyState,
  tags: ['autodocs'],
  args: {
    title: 'No reports yet',
    description: 'Reports will appear here when they are available.',
  },
};

export default meta;

type Story = StoryObj<MtkEmptyState>;

export const Default: Story = {};

export const WithoutDescription: Story = {
  args: {
    title: 'No reports yet',
    description: undefined,
  },
};
