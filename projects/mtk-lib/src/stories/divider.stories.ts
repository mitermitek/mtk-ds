import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MtkDivider } from '../public-api';

const meta: Meta<MtkDivider> = {
  title: 'Divider',
  component: MtkDivider,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<MtkDivider>;

export const Default: Story = {};
