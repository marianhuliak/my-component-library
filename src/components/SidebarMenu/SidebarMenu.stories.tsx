import type { Meta, StoryObj } from '@storybook/react';
import { SidebarMenu } from './SidebarMenu';
import { useState } from 'react';
import { Home, Settings, User, Mail, FileText, Folder, Image, Calendar } from 'lucide-react';

const meta: Meta<typeof SidebarMenu> = {
  title: 'Navigation/SidebarMenu',
  component: SidebarMenu,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Sidebar menu component with support for nested items and slide animations',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const SidebarWrapper = (args: any) => {
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <div style={{ height: '100vh', position: 'relative' }}>
      <div style={{ padding: '20px' }}>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          style={{
            padding: '12px 24px',
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          {isOpen ? 'Close Menu' : 'Open Menu'}
        </button>
      </div>
      <SidebarMenu {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
};

const simpleMenuItems = [
  {
    id: '1',
    label: 'Home',
    icon: <Home size={18} />,
  },
  {
    id: '2',
    label: 'Profile',
    icon: <User size={18} />,
  },
  {
    id: '3',
    label: 'Settings',
    icon: <Settings size={18} />,
  },
  {
    id: '4',
    label: 'Mail',
    icon: <Mail size={18} />,
  },
];

const nestedMenuItems = [
  {
    id: '1',
    label: 'Home',
    icon: <Home size={18} />,
  },
  {
    id: '2',
    label: 'Files',
    icon: <Folder size={18} />,
    children: [
      {
        id: '2-1',
        label: 'Documents',
        icon: <FileText size={16} />,
      },
      {
        id: '2-2',
        label: 'Images',
        icon: <Image size={16} />,
      },
      {
        id: '2-3',
        label: 'Archives',
        icon: <Folder size={16} />,
      },
    ],
  },
  {
    id: '3',
    label: 'Tools',
    icon: <Settings size={18} />,
    children: [
      {
        id: '3-1',
        label: 'Calendar',
        icon: <Calendar size={16} />,
      },
      {
        id: '3-2',
        label: 'Settings',
        icon: <Settings size={16} />,
        children: [
          {
            id: '3-2-1',
            label: 'General',
          },
          {
            id: '3-2-2',
            label: 'Security',
          },
          {
            id: '3-2-3',
            label: 'Notifications',
          },
        ],
      },
    ],
  },
  {
    id: '4',
    label: 'Profile',
    icon: <User size={18} />,
  },
];

export const SimpleMenu: Story = {
  render: (args) => <SidebarWrapper {...args} />,
  args: {
    items: simpleMenuItems,
    title: 'Simple Menu',
  },
};

export const NestedMenu: Story = {
  render: (args) => <SidebarWrapper {...args} />,
  args: {
    items: nestedMenuItems,
    title: 'Nested Menu',
  },
};

export const DeepNested: Story = {
  render: (args) => <SidebarWrapper {...args} />,
  args: {
    items: nestedMenuItems,
    title: 'Deep Nested Menu',
  },
};

export const NoIcons: Story = {
  render: (args) => <SidebarWrapper {...args} />,
  args: {
    items: [
      { id: '1', label: 'Home Page' },
      { 
        id: '2', 
        label: 'Sections',
        children: [
          { id: '2-1', label: 'News' },
          { id: '2-2', label: 'Articles' },
          { id: '2-3', label: 'Blog' },
        ]
      },
      { id: '3', label: 'Contact' },
    ],
    title: 'Menu without Icons',
  },
};