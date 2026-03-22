import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './textarea';
import { Label } from './label';

const meta: Meta<typeof Textarea> = {
  title: 'UI/Textarea',
  component: Textarea,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: { placeholder: 'Type your message here.' },
};

export const WithValue: Story = {
  args: { defaultValue: 'This is some pre-filled content in the textarea.' },
};

export const Disabled: Story = {
  args: { placeholder: 'This is disabled.', disabled: true },
};

export const WithLabel: Story = {
  render: () => (
    <div className="grid gap-1.5 w-64">
      <Label htmlFor="message">Your message</Label>
      <Textarea id="message" placeholder="Type your message here." />
    </div>
  ),
};
