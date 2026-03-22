import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from './progress';

const meta: Meta<typeof Progress> = {
  title: 'UI/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { value: 60 },
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = {};
export const Empty: Story = { args: { value: 0 } };
export const Half: Story = { args: { value: 50 } };
export const Full: Story = { args: { value: 100 } };

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-64">
      <div className="grid gap-1">
        <p className="text-sm text-muted-foreground">0%</p>
        <Progress value={0} />
      </div>
      <div className="grid gap-1">
        <p className="text-sm text-muted-foreground">33%</p>
        <Progress value={33} />
      </div>
      <div className="grid gap-1">
        <p className="text-sm text-muted-foreground">66%</p>
        <Progress value={66} />
      </div>
      <div className="grid gap-1">
        <p className="text-sm text-muted-foreground">100%</p>
        <Progress value={100} />
      </div>
    </div>
  ),
};
