import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MtkAvatar } from '../public-api';

const meta: Meta<MtkAvatar> = {
  title: 'Avatar',
  component: MtkAvatar,
  tags: ['autodocs'],
  args: {
    name: 'Ada Lovelace',
  },
};

export default meta;

type Story = StoryObj<MtkAvatar>;

export const Initials: Story = {};
