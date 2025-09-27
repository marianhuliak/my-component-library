import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Form/Input',
  component: Input,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Smart Input component with support for different types, password visibility toggle, and clearable functionality',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'number', 'email'],
    },
    clearable: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
    label: 'Basic Input',
  },
};

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter password...',
    label: 'Password',
  },
};

export const PasswordWithValue: Story = {
  args: {
    type: 'password',
    value: 'secretpassword123',
    label: 'Password with initial value',
  },
};

export const Clearable: Story = {
  args: {
    placeholder: 'This input can be cleared',
    clearable: true,
    label: 'Input with clear button',
  },
};

export const ClearableWithValue: Story = {
  args: {
    value: 'This text can be cleared',
    clearable: true,
    label: 'Filled input with clear functionality',
  },
};

export const Number: Story = {
  args: {
    type: 'number',
    placeholder: 'Enter number...',
    label: 'Number Input',
  },
};

export const Email: Story = {
  args: {
    type: 'email',
    placeholder: 'example@email.com',
    label: 'Email Address',
  },
};

export const WithError: Story = {
  args: {
    value: 'invalid-email',
    label: 'Email with error',
    error: 'Invalid email address',
  },
};

export const Disabled: Story = {
  args: {
    value: 'Disabled input',
    disabled: true,
    label: 'Disabled state',
  },
};

export const PasswordClearable: Story = {
  args: {
    type: 'password',
    clearable: true,
    value: 'password123',
    label: 'Password with clear button',
  },
};
