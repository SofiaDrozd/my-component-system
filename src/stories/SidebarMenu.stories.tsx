import type { Meta, StoryObj } from '@storybook/react';
import { SidebarMenu, type MenuItem } from '../components/SidebarMenu';
import { Home, Settings, User, Bell, LogOut, FileText } from 'lucide-react';
import { useState, useEffect } from 'react';

const meta: Meta<typeof SidebarMenu> = {
  title: 'Components/SidebarMenu',
  component: SidebarMenu,
  tags: ['autodocs'], 
  parameters: {
    layout: 'fullscreen', 
    docs: {
      description: {
        component: 'Navigation menu that slides in from the right. Supports multiple levels of nesting and backdrop closing.',
      },
    },
  },
  argTypes: {
    isOpen: {
      control: 'boolean',
      description: 'Controls visibility of the menu (open/closed state)',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    title: {
      control: 'text',
      description: 'Header title displayed at the top of the sidebar',
    },
    items: {
      control: 'object',
      description: 'Array of navigation items (supports recursive children)',
    },
    onClose: {
      action: 'closed',
      description: 'Callback triggered when the user clicks the close button or the backdrop',
    },
  },
};

export default meta;
type Story = StoryObj<typeof SidebarMenu>;

const defaultItems: MenuItem[] = [
  { id: '1', label: 'Home', icon: <Home size={18} /> },
  { 
    id: '2', 
    label: 'Profile', 
    icon: <User size={18} />,
    children: [
      { id: '2-1', label: 'Personal Info' },
      { id: '2-2', label: 'Security' },
    ]
  },
  { 
    id: '3', 
    label: 'Settings', 
    icon: <Settings size={18} />,
    children: [
      { id: '3-1', label: 'General' },
      { id: '3-2', label: 'Notifications', icon: <Bell size={16}/> },
    ]
  },
  { id: '4', label: 'Logout', icon: <LogOut size={18} /> },
];

const InteractiveTemplate = (args: any) => {
  const [isOpen, setIsOpen] = useState(args.isOpen);

  useEffect(() => {
    setIsOpen(args.isOpen);
  }, [args.isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    args.onClose?.();
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(to bottom right, #f8fafc, #e2e8f0)',
      position: 'relative' 
    }}>
      <header style={{ 
        background: 'white', 
        padding: '1rem 2rem', 
        borderBottom: '1px solid #e2e8f0',
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{ fontWeight: 'bold', color: '#475569' }}>My Dashboard</h1>
        <button 
          onClick={() => setIsOpen(true)}
          style={{
            padding: '0.5rem 1rem',
            background: '#4f46e5',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            cursor: 'pointer',
            fontWeight: 500,
            boxShadow: '0 2px 4px rgba(79, 70, 229, 0.2)'
          }}
        >
          Open Menu
        </button>
      </header>

      <main style={{ padding: '2rem' }}>
        <div style={{ 
          background: 'white', 
          padding: '2rem', 
          borderRadius: '0.75rem', 
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Content Area</h2>
          <p style={{ lineHeight: '1.6', color: '#64748b' }}>
            Click <strong>"Open Menu"</strong> top right to test the component.
            Or toggle <code>isOpen</code> in the Controls panel below.
            <br /><br />
            The menu overlays this content using a backdrop.
          </p>
        </div>
      </main>

      <SidebarMenu 
        {...args} 
        isOpen={isOpen} 
        onClose={handleClose} 
      />
    </div>
  );
};

export const Default: Story = {
  args: {
    isOpen: false,
    title: 'Navigation',
    items: defaultItems,
  },
  render: InteractiveTemplate,
};

export const StartOpen: Story = {
  args: {
    ...Default.args,
    isOpen: true,
  },
  render: InteractiveTemplate,
};

export const DeepNesting: Story = {
  args: {
    isOpen: true,
    title: 'File System',
    items: [
      {
        id: 'root',
        label: 'Root',
        icon: <FileText size={18} />,
        children: [
          {
            id: 'f1',
            label: 'Folder A',
            children: [
              {
                id: 'f1-1',
                label: 'Subfolder A.1',
                children: [
                    { id: 'f1-1-1', label: 'Deep File.txt' }
                ]
              }
            ]
          },
          {
            id: 'f2',
            label: 'Folder B',
            children: [{ id: 'f2-1', label: 'File.png' }]
          }
        ]
      }
    ]
  },
  render: InteractiveTemplate,
};