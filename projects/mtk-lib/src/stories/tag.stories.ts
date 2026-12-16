import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MtkTag } from '../public-api';

const meta: Meta<MtkTag> = {
  title: 'Tag',
  component: MtkTag,
  tags: ['autodocs'],
  args: {
    label: 'Invoice',
  },
};

export default meta;

type Story = StoryObj<MtkTag>;

export const Default: Story = {};
