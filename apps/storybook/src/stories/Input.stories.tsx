import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Input, InputProps } from '@repo/ui';

const meta: Meta<InputProps> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'password'] },
    required: { control: 'boolean' },
  },
  decorators: [
    (Story) => {
      const [value, setValue] = useState('');
      return <Story args={{ ...Story.args, value, onChange: setValue }} />;
    },
  ],
};

export default meta;
type Story = StoryObj<InputProps>;

export const Default: Story = {
  args: {
    label: '邮箱',
    value: '',
    placeholder: '输入邮箱',
    type: 'email',
  },
};

export const Required: Story = {
  args: {
    label: '密码',
    value: '',
    placeholder: '输入密码',
    type: 'password',
    required: true,
  },
};