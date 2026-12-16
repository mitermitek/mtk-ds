import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MtkList } from '../public-api';

const meta: Meta<MtkList> = {
  title: 'List',
  component: MtkList,
  tags: ['autodocs'],
  args: {
    items: ['Quarterly report', 'Annual summary', 'Budget overview'],
  },
  render: (args) => ({
    props: args,
    template: `<mtk-list [items]="items"></mtk-list>`,
  }),
};

export default meta;

type Story = StoryObj<MtkList>;

export const Default: Story = {};
