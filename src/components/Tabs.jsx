import React, { useState } from 'react';

export const Tabs = ({ children, defaultIndex = 0 }) => {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  const childrenArray = React.Children.toArray(children);
  
  const tabList = childrenArray.find(child => child.type === TabList);
  const tabPanels = childrenArray.find(child => child.type === TabPanels);

  return (
    <div className="tabs">
      {tabList && React.cloneElement(tabList, { activeIndex, setActiveIndex })}
      {tabPanels && React.cloneElement(tabPanels, { activeIndex })}
    </div>
  );
};

export const TabList = ({ children, activeIndex, setActiveIndex }) => {
  return (
    <div className="tab-list">
      {React.Children.map(children, (child, index) => {
        return React.cloneElement(child, {
          isActive: index === activeIndex,
          onClick: () => setActiveIndex(index),
          index
        });
      })}
    </div>
  );
};

export const Tab = ({ children, isActive, onClick }) => {
  return (
    <button
      className={`tab ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export const TabPanels = ({ children, activeIndex }) => {
  return (
    <div className="tab-panels">
      {React.Children.toArray(children)[activeIndex]}
    </div>
  );
};

export const TabPanel = ({ children }) => {
  return <div className="tab-panel">{children}</div>;
};