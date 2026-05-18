import React, { Component } from 'react';
import ProductsSection from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'ProductsSection',
  importPath: 'components/ProductsSection',
  previews: [
  {
    name: 'Default',
    description: 'Fyonka products grid with size selectors',
    render: () => <ProductsSection />
  }]

};
export default previews;