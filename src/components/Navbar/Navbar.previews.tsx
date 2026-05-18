import React, { Component } from 'react';
import Navbar from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Navbar',
  importPath: 'components/Navbar',
  previews: [
  {
    name: 'Default',
    description: 'Fixed luxury navigation header for Fyonka Store',
    render: () =>
    <div className="relative min-h-[200px] bg-background-muted">
          <Navbar />
          <div className="pt-32 px-12 font-body text-sm text-foreground-muted">
            Navbar is fixed to the top of the viewport.
          </div>
        </div>

  }]

};
export default previews;