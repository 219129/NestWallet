import type { Meta, StoryObj } from '@storybook/react';
import { Button, ButtonProps } from '@repo/ui';

const meta: Meta<ButtonProps> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary'] },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<ButtonProps>;

export const Primary: Story = {
  args: {
    children: '按钮',
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    children: '按钮',
    variant: 'secondary',
  },
};

export const Disabled: Story = {
  args: {
    children: '按钮',
    disabled: true,
  },
};