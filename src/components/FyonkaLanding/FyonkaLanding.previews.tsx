import React, { Component } from 'react';
import FyonkaLanding from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'FyonkaLanding',
  importPath: 'components/FyonkaLanding',
  previews: [
  {
    name: 'Full page',
    description: 'Complete Fyonka Store landing page composition',
    render: () => <FyonkaLanding />
  }]

};
export default previews;