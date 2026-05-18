import React, { Component } from 'react';
import Testimonials from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Testimonials',
  importPath: 'components/Testimonials',
  previews: [
  {
    name: 'Default',
    description: 'Soft elegant testimonial slider',
    render: () => <Testimonials />
  }]

};
export default previews;