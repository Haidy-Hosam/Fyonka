import React, { Component } from 'react';
import Badge from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Badge',
  importPath: 'components/Badge',
  previews: [
  {
    name: 'Variants',
    description: 'All available badge variants',
    render: () =>
    <div className="flex flex-wrap items-center gap-2">
          <Badge variant="neutral">Neutral</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
        </div>

  },
  {
    name: 'With status dot',
    description: 'Badges with a leading status dot',
    render: () =>
    <div className="flex flex-wrap items-center gap-2">
          <Badge variant="success" dot>
            Live
          </Badge>
          <Badge variant="warning" dot>
            In review
          </Badge>
          <Badge variant="neutral" dot>
            Draft
          </Badge>
          <Badge variant="danger" dot>
            Action needed
          </Badge>
        </div>

  },
  {
    name: 'Sizes',
    description: 'Small and medium sizes',
    render: () =>
    <div className="flex items-center gap-2">
          <Badge size="sm">Small</Badge>
          <Badge size="md">Medium</Badge>
        </div>

  },
  {
    name: 'As count',
    description: 'Used as a numeric counter',
    render: () =>
    <div className="flex items-center gap-3">
          <Badge variant="primary">12</Badge>
          <Badge variant="danger">99+</Badge>
        </div>

  }]

};
export default previews;