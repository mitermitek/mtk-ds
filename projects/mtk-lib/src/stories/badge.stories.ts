import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MtkBadge } from '../public-api';

const meta: Meta<MtkBadge> = {
  title: 'Badge',
  component: MtkBadge,
  tags: ['autodocs'],
  parameters: {
    controls: {
      include: ['label', 'variant'],
    },
  },
  argTypes: {
    label: {
      control: 'text',
    },
    variant: {
      control: 'select',
      options: ['neutral', 'info', 'success', 'warning', 'error'],
    },
  },
  args: {
    label: 'Ready',
    variant: 'success',
  },
};

export default meta;

type Story = StoryObj<MtkBadge>;

export const Default: Story = {};
