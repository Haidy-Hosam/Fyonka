import React, { Component } from 'react';
import AboutSection from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'AboutSection',
  importPath: 'components/AboutSection',
  previews: [
  {
    name: 'Default',
    description: 'Fyonka brand story section',
    render: () => <AboutSection />
  }]

};
export default previews;