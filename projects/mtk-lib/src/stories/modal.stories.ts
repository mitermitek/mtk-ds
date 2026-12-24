import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular-vite';
import { MtkButton, MtkModal } from '../public-api';

const meta: Meta<MtkModal> = {
  title: 'Modal',
  component: MtkModal,
  decorators: [moduleMetadata({ imports: [MtkButton] })],
  tags: ['autodocs'],
  parameters: {
    controls: {
      include: [
        'id',
        'open',
        'title',
        'description',
        'size',
        'variant',
        'cancelLabel',
        'confirmLabel',
        'confirmDisabled',
      ],
    },
  },
  argTypes: {
    id: { control: 'text', description: 'Unique ID for this modal instance.' },
    open: { control: 'boolean' },
    title: { control: 'text' },
    description: { control: 'text' },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    variant: { control: 'select', options: ['default', 'danger'] },
    cancelLabel: { control: 'text' },
    confirmLabel: { control: 'text' },
    confirmDisabled: { control: 'boolean' },
  },
  args: {
    id: 'example-modal',
    open: false,
    title: 'Confirm changes',
    description: 'Review the changes before continuing.',
    size: 'medium',
    variant: 'default',
    cancelLabel: 'Cancel',
    confirmLabel: 'Confirm',
    confirmDisabled: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <button mtkButton type="button" (click)="open = true">Open modal</button>
      <mtk-modal
        [id]="id"
        [open]="open"
        [title]="title"
        [description]="description"
        [size]="size"
        [variant]="variant"
        [cancelLabel]="cancelLabel"
        [confirmLabel]="confirmLabel"
        [confirmDisabled]="confirmDisabled"
        (confirm)="open = false"
        (cancel)="open = false"
      >
        <p>Modal body content.</p>
      </mtk-modal>
    `,
  }),
};

export default meta;

type Story = StoryObj<MtkModal>;

export const Default: Story = {};

export const Danger: Story = {
  args: {
    title: 'Delete item',
    description: 'This action cannot be undone.',
    variant: 'danger',
    confirmLabel: 'Delete',
  },
};

export const Small: Story = {
  args: {
    title: 'Small modal',
    size: 'small',
  },
};

export const Medium: Story = {
  args: {
    title: 'Medium modal',
    size: 'medium',
  },
};

export const Large: Story = {
  args: {
    title: 'Large modal',
    size: 'large',
  },
};
