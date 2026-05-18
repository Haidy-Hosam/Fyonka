import React, { Component } from 'react';
import ContactSection from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'ContactSection',
  importPath: 'components/ContactSection',
  previews: [
  {
    name: 'Default',
    description: 'Contact section with channels and form',
    render: () => <ContactSection />
  }]

};
export default previews;