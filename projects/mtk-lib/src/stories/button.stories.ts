import type { Meta, StoryObj } from '@storybook/angular-vite';
import { fn } from 'storybook/test';
import { MtkButton } from '../public-api';

const meta: Meta<MtkButton> = {
  title: 'Button',
  component: MtkButton,
  tags: ['autodocs'],
  parameters: {
    controls: {
      include: ['variant', 'size', 'disabled'],
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'text'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: {
      control: 'boolean',
    },
  },
  args: {},
  render: (args) => ({
    props: { ...args, onClick: fn() },
    template: `<button mtkButton [variant]="variant" [size]="size" [disabled]="disabled" (click)="onClick()">
      Button
    </button>`,
  }),
};
export default meta;

type Story = StoryObj<MtkButton>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    size: 'md',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    size: 'md',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    size: 'md',
  },
};

export const Text: Story = {
  args: {
    variant: 'text',
    size: 'md',
  },
};

export const Small: Story = {
  args: {
    variant: 'primary',
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    variant: 'primary',
    size: 'lg',
  },
};

export const Disabled: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    disabled: true,
  },
};
