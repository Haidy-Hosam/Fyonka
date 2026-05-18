import React, { Component } from 'react';
import WhyChooseUs from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'WhyChooseUs',
  importPath: 'components/WhyChooseUs',
  previews: [
  {
    name: 'Default',
    description: 'Six brand value cards with rose-gold accents',
    render: () => <WhyChooseUs />
  }]

};
export default previews;