import React from 'react';
import * as FaIcons from 'react-icons/fa';
import * as SiIcons from 'react-icons/si';

export function getIcon(iconName, props = {}) {
  if (!iconName) return <FaIcons.FaCode {...props} />;
  
  if (FaIcons[iconName]) {
    const Component = FaIcons[iconName];
    return <Component {...props} />;
  }

  if (SiIcons[iconName]) {
    const Component = SiIcons[iconName];
    return <Component {...props} />;
  }

  return <FaIcons.FaCode {...props} />;
}
