import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MtkSpinner } from '../public-api';

const meta: Meta<MtkSpinner> = {
  title: 'Spinner',
  component: MtkSpinner,
  tags: ['autodocs'],
  parameters: {
    controls: {
      include: ['size', 'label'],
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    label: {
      control: 'text',
    },
  },
  args: {
    size: 'md',
    label: 'Loading...',
  },
  render: (args) => ({
    props: args,
    template: `<mtk-spinner [size]="size" [label]="label"></mtk-spinner>`,
  }),
};

export default meta;

type Story = StoryObj<MtkSpinner>;

export const Default: Story = {};

export const Small: Story = {
  args: {
    size: 'sm',
    label: 'Loading...',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    label: 'Loading...',
  },
};

export const WithoutLabel: Story = {
  args: {
    size: 'md',
    label: undefined,
  },
};
