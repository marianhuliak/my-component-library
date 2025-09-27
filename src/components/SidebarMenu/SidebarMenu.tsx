import React, { useState } from 'react';
import { ChevronDown, ChevronRight, X } from 'lucide-react';
import './SidebarMenu.css';

export interface MenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  href?: string;
  children?: MenuItem[];
}

export interface SidebarMenuProps {
  items: MenuItem[];
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

const MenuItemComponent: React.FC<{
  item: MenuItem;
  level?: number;
}> = ({ item, level = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  const toggleExpand = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <div className="menu-item">
      <div
        className={`menu-item-content level-${level} ${hasChildren ? 'has-children' : ''}`}
        onClick={toggleExpand}
        style={{ paddingLeft: `${level * 20 + 16}px` }}
      >
        {item.icon && <span className="menu-item-icon">{item.icon}</span>}
        <span className="menu-item-label">{item.label}</span>
        {hasChildren && (
          <span className="menu-item-chevron">
            {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </span>
        )}
      </div>
      
      {hasChildren && (
        <div className={`menu-submenu ${isExpanded ? 'expanded' : ''}`}>
          {item.children?.map((child) => (
            <MenuItemComponent key={child.id} item={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  items,
  isOpen,
  onClose,
  title = 'Menu',
}) => {
  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'visible' : ''}`}
        onClick={onClose}
      />

      
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3 className="sidebar-title">{title}</h3>
          <button onClick={onClose} className="sidebar-close">
            <X size={20} />
          </button>
        </div>
        
        <div className="sidebar-content">
          {items.map((item) => (
            <MenuItemComponent key={item.id} item={item} />
          ))}
        </div>
      </div>
    </>
  );
};