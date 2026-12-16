import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MtkSkeleton } from '../public-api';

const meta: Meta<MtkSkeleton> = {
  title: 'Skeleton',
  component: MtkSkeleton,
  tags: ['autodocs'],
  args: {
    label: 'Loading account details',
  },
};

export default meta;

type Story = StoryObj<MtkSkeleton>;

export const Default: Story = {};
