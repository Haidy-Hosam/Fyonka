import React, { Component } from 'react';
import Footer from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Footer',
  importPath: 'components/Footer',
  previews: [
  {
    name: 'Default',
    description: 'Luxury footer with newsletter, links, and socials',
    render: () => <Footer />
  }]

};
export default previews;