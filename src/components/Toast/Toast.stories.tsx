import type { Meta, StoryObj } from '@storybook/react';
import { Toast } from './Toast';
import { useState } from 'react';

const meta: Meta<typeof Toast> = {
  title: 'Feedback/Toast',
  component: Toast,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Toast component for displaying notifications with auto-dismiss functionality',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['success', 'error', 'warning', 'info'],
    },
    position: {
      control: { type: 'select' },
      options: ['top-right', 'top-left', 'bottom-right', 'bottom-left'],
    },
    duration: {
      control: { type: 'number', min: 0, max: 10000, step: 500 },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;


const ToastWrapper = (args: any) => {
  const [isVisible, setIsVisible] = useState(true);
  
  if (!isVisible) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <button 
          onClick={() => setIsVisible(true)}
          style={{
            padding: '12px 24px',
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Show Toast Again
        </button>
      </div>
    );
  }

  return <Toast {...args} onClose={() => setIsVisible(false)} />;
};

export const Success: Story = {
  render: (args) => <ToastWrapper {...args} />,
  args: {
    type: 'success',
    message: 'Operation completed successfully!',
    duration: 4000,
  },
};

export const Error: Story = {
  render: (args) => <ToastWrapper {...args} />,
  args: {
    type: 'error',
    message: 'An error occurred while processing the request',
    duration: 5000,
  },
};

export const Warning: Story = {
  render: (args) => <ToastWrapper {...args} />,
  args: {
    type: 'warning',
    message: 'Warning! This is a cautionary message',
    duration: 4000,
  },
};

export const Info: Story = {
  render: (args) => <ToastWrapper {...args} />,
  args: {
    type: 'info',
    message: 'Informational message for the user',
    duration: 3000,
  },
};

export const LongMessage: Story = {
  render: (args) => <ToastWrapper {...args} />,
  args: {
    type: 'info',
    message: 'This is a long message that demonstrates how the Toast component handles text that takes up more space and spans multiple lines',
    duration: 6000,
  },
};

export const TopLeft: Story = {
  render: (args) => <ToastWrapper {...args} />,
  args: {
    type: 'success',
    message: 'Toast in top left corner',
    position: 'top-left',
    duration: 4000,
  },
};

export const BottomLeft: Story = {
  render: (args) => <ToastWrapper {...args} />,
  args: {
    type: 'warning',
    message: 'Toast in bottom left corner',
    position: 'bottom-left',
    duration: 4000,
  },
};

export const NoAutoClose: Story = {
  render: (args) => <ToastWrapper {...args} />,
  args: {
    type: 'error',
    message: 'This Toast does not auto-dismiss',
    duration: 0,
    showCloseButton: true,
  },
};

export const NoCloseButton: Story = {
  render: (args) => <ToastWrapper {...args} />,
  args: {
    type: 'info',
    message: 'Toast without close button',
    showCloseButton: false,
    duration: 3000,
  },
};