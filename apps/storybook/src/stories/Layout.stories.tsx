import type { Meta, StoryObj } from '@storybook/react';
import { Layout, LayoutProps } from '@repo/ui';
import { Button } from '@repo/ui';

const meta: Meta<LayoutProps> = {
  title: 'Components/Layout',
  component: Layout,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'select', options: ['row', 'column'] },
    justify: { control: 'select', options: ['flex-start', 'center', 'flex-end', 'space-between'] },
    align: { control: 'select', options: ['flex-start', 'center', 'flex-end'] },
  },
};

export default meta;
type Story = StoryObj<LayoutProps>;

export const RowCenter: Story = {
  args: {
    children: (
      <>
        <Button>左</Button>
        <Button>中</Button>
        <Button>右</Button>
      </>
    ),
    direction: 'row',
    justify: 'center',
    align: 'center',
  },
};

export const ColumnSpaceBetween: Story = {
  args: {
    children: (
      <>
        <Button variant="primary">上</Button>
        <Button variant="secondary">下</Button>
      </>
    ),
    direction: 'column',
    justify: 'space-between',
    align: 'center',
    className: 'h-64 w-64 border',
  },
};