import React, { Component } from 'react';
import InstagramSection from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'InstagramSection',
  importPath: 'components/InstagramSection',
  previews: [
  {
    name: 'Default',
    description: 'Instagram social proof grid',
    render: () => <InstagramSection />
  }]

};
export default previews;