import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MtkDescriptionList } from '../public-api';

const meta: Meta<MtkDescriptionList> = {
  title: 'DescriptionList',
  component: MtkDescriptionList,
  tags: ['autodocs'],
  args: {
    items: [
      { term: 'Owner', value: 'Finance' },
      { term: 'Updated', value: 'Today' },
      { term: 'Status', value: 'Ready for review' },
    ],
  },
};

export default meta;

type Story = StoryObj<MtkDescriptionList>;

export const Default: Story = {};
