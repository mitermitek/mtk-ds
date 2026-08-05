import type { Meta, StoryObj } from '@storybook/angular-vite';
import { MtkBanner } from '../public-api';

const meta: Meta<MtkBanner> = {
  title: 'Banner',
  component: MtkBanner,
  tags: ['autodocs'],
  parameters: {
    controls: {
      include: ['message', 'variant', 'dismissible'],
    },
  },
  argTypes: {
    message: {
      control: 'text',
    },
    variant: {
      control: 'select',
      options: ['info', 'success', 'warning', 'error'],
    },
    dismissible: {
      control: 'boolean',
    },
  },
  args: {
    message: 'This banner is info by default.',
    variant: 'info',
    dismissible: false,
  },
  render: (args) => ({
    props: args,
    template: `<mtk-banner [message]="message" [variant]="variant" [dismissible]="dismissible"></mtk-banner>`,
  }),
};

export default meta;

type Story = StoryObj<MtkBanner>;

export const Default: Story = {};

export const Info: Story = {
  args: {
    message: 'This is the default info banner.',
    variant: 'info',
  },
};

export const Success: Story = {
  args: {
    message: 'Everything went well.',
    variant: 'success',
  },
};

export const Warning: Story = {
  args: {
    message: 'Please review the data before continuing.',
    variant: 'warning',
  },
};

export const Error: Story = {
  args: {
    message: 'An error occurred while saving your changes.',
    variant: 'error',
  },
};

export const Dismissible: Story = {
  args: {
    message: 'This banner can be dismissed.',
    variant: 'info',
    dismissible: true,
  },
};
