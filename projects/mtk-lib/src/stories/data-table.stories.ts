import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MtkDataTable } from '../public-api';

const meta: Meta<MtkDataTable> = {
  title: 'DataTable',
  component: MtkDataTable,
  tags: ['autodocs'],
  args: {
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'status', label: 'Status' },
      { key: 'updated', label: 'Last updated' },
    ],
    rows: [
      { name: 'Quarterly report', status: 'Ready', updated: 'Today' },
      { name: 'Annual summary', status: 'In review', updated: 'Yesterday' },
    ],
  },
  render: (args) => ({
    props: args,
    template: `<mtk-data-table [columns]="columns" [rows]="rows"></mtk-data-table>`,
  }),
};

export default meta;

type Story = StoryObj<MtkDataTable>;

export const Default: Story = {};
