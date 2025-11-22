import React, { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import styles from './index.module.sass';

export interface MenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
}

const SidebarItem = ({ item, depth = 0 }: { item: MenuItem; depth?: number }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  return (
    <div>
      <button
        onClick={() => hasChildren && setIsExpanded(!isExpanded)}
        // Комбінуємо базовий клас та клас активного стану з модуля
        className={`${styles['menu-item-btn']} ${isExpanded ? styles.active : ''}`}
        style={{ paddingLeft: `${(depth + 1) * 20}px` }}
        aria-expanded={hasChildren ? isExpanded : undefined}
      >
        {item.icon && <span style={{ color: 'var(--text-muted)' }}>{item.icon}</span>}
        <span style={{ flex: 1 }}>{item.label}</span>
        {hasChildren && (
          <ChevronDown 
            size={16} 
            className={`${styles.chevron} ${isExpanded ? styles.rotated : ''}`} 
          />
        )}
      </button>
      
      <div className={`${styles.submenu} ${isExpanded ? styles.expanded : ''}`}>
        {hasChildren && item.children!.map(child => (
          <SidebarItem key={child.id} item={child} depth={depth + 1} />
        ))}
      </div>
    </div>
  );
};

export const SidebarMenu = ({ isOpen, onClose, items, title = "Menu" }: { isOpen: boolean, onClose: () => void, items: MenuItem[], title?: string }) => {
  return (
    <>
      <div 
        className={`${styles['sidebar-backdrop']} ${isOpen ? styles.open : ''}`} 
        onClick={onClose}
        role="presentation"
      />
      
      <div 
        className={`${styles['sidebar-panel']} ${isOpen ? styles.open : ''}`}
        role="dialog" 
        aria-modal="true" 
        aria-label={title}
      >
        <div className={styles['sidebar-header']}>
          <h2>{title}</h2>
          <button 
            onClick={onClose} 
            className={styles['btn-icon']} 
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className={styles['sidebar-content']}>
          {items.map(item => <SidebarItem key={item.id} item={item} />)}
        </div>
        
        <div className={styles['sidebar-footer']}>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center' }}>
            © 2025 System
          </p>
        </div>
      </div>
    </>
  );
};