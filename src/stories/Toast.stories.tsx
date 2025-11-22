import type { Meta, StoryObj } from '@storybook/react';
import { ToastContainer, Toast } from '../components/Toast';

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'A notification component for displaying brief messages (success, error, warning, info). Includes auto-dismiss functionality.',
      },
    },
  },
  argTypes: {
    type: {
      description: 'Visual variant of the toast',
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
      table: {
        defaultValue: { summary: 'info' },
      },
    },
    message: {
      description: 'The content text to display',
      control: 'text',
    },
    duration: {
      description: 'Time in milliseconds before the toast automatically dismisses',
      control: { type: 'number', min: 1000, max: 10000, step: 500 },
      table: {
        defaultValue: { summary: '3000' },
      },
    },
    onClose: {
      description: 'Callback function triggered when the toast is closed (either manually or via timeout)',
      action: 'closed',
    },
    id: {
      description: 'Unique identifier for the toast (used for managing lists of toasts)',
      control: false,
    },
  },
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Success: Story = {
  args: {
    id: '1',
    type: 'success',
    message: 'Data saved successfully!',
    duration: 5000,
    onClose: () => console.log('Closed'),
  },
};

export const Error: Story = {
  args: {
    ...Success.args,
    type: 'error',
    message: 'Failed to connect to server.',
  },
};

export const Warning: Story = {
  args: {
    ...Success.args,
    type: 'warning',
    message: 'Your session is about to expire.',
  },
};

export const Info: Story = {
  args: {
    ...Success.args,
    type: 'info',
    message: 'New update available.',
  },
};

export const MultipleToastsStack = () => {
  const dummyToasts = [
    { id: '1', type: 'success' as const, message: 'Action successful', onClose: () => {} },
    { id: '2', type: 'info' as const, message: 'Check your email', onClose: () => {} },
    { id: '3', type: 'error' as const, message: 'Network error', onClose: () => {} },
  ];

  return (
    <div style={{ height: '200px', position: 'relative' }}>
      <p style={{ fontFamily: 'sans-serif', color: '#64748b' }}>Toasts are fixed to bottom-right. Look there! ↘️</p>
      <ToastContainer toasts={dummyToasts} removeToast={() => {}} />
    </div>
  );
};