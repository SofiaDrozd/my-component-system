import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '../components/Input';
import { Mail, Lock } from 'lucide-react';
import { useState, useEffect } from 'react';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'A versatile input component supporting labels, icons, error states, password toggling, and clearable functionality.',
      },
    },
  },
  argTypes: {
    label: {
      description: 'Text label displayed above the input field',
      control: 'text',
    },
    placeholder: {
      description: 'Placeholder text shown when input is empty',
      control: 'text',
    },
    error: {
      description: 'Error message displayed below the input in red',
      control: 'text',
    },
    type: {
      description: 'HTML input type (text, password, email, etc.)',
      control: 'select',
      options: ['text', 'password', 'email', 'number'],
    },
    clearable: {
      description: 'If true, shows a clear button (X) when the input has a value',
      control: 'boolean',
    },
    disabled: {
      description: 'Disables interaction with the input',
      control: 'boolean',
    },
    startIcon: { 
      description: 'Icon element rendered at the start of the input',
      control: false 
    },
    value: {
      description: 'Current value of the input',
      control: 'text',
    },
    onChange: {
      description: 'Callback fired when value changes',
    },
    onClear: {
      description: 'Callback fired when the clear button is clicked',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '50vh',
        width: '100%' 
      }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <Story />
        </div>
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Input>;

const InteractiveTemplate = (args: any) => {
  const [value, setValue] = useState(args.value || '');

  useEffect(() => {
    setValue(args.value || '');
  }, [args.value]);

  return (
    <Input
      {...args}
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        args.onChange?.(e);
      }}
      onClear={() => {
        setValue('');
        args.onClear?.();
      }}
    />
  );
};

export const Default: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
  },
  render: InteractiveTemplate,
};

export const WithIcon: Story = {
  args: {
    label: 'Email Address',
    type: 'email',
    placeholder: 'john@example.com',
    startIcon: <Mail size={18} />,
  },
  render: InteractiveTemplate,
};

export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: '••••••••',
    startIcon: <Lock size={18} />,
    value: 'secret123', 
  },
  render: InteractiveTemplate,
};

export const WithError: Story = {
  args: {
    label: 'Email',
    value: 'invalid-email',
    error: 'Please enter a valid email address',
    startIcon: <Mail size={18} />,
  },
  render: InteractiveTemplate,
};

export const Clearable: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search...',
    clearable: true,
    value: 'Click X to clear me',
  },
  render: InteractiveTemplate,
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    value: 'Cannot change this',
    disabled: true,
  },
  render: InteractiveTemplate,
};