import React, { Component } from 'react';
import Avatar from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Avatar',
  importPath: 'components/Avatar',
  previews: [
  {
    name: 'With image',
    description: 'Avatar loaded from a URL',
    render: () =>
    <Avatar
      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
      name="Haidy Larsson" />


  },
  {
    name: 'Initials fallback',
    description: 'Falls back to initials when no image is provided',
    render: () =>
    <div className="flex items-center gap-3">
          <Avatar name="Haidy Larsson" />
          <Avatar name="Mira Okafor" />
          <Avatar name="J" />
        </div>

  },
  {
    name: 'Sizes',
    description: 'All available sizes',
    render: () =>
    <div className="flex items-end gap-3">
          <Avatar name="Haidy Larsson" size="xs" />
          <Avatar name="Haidy Larsson" size="sm" />
          <Avatar name="Haidy Larsson" size="md" />
          <Avatar name="Haidy Larsson" size="lg" />
          <Avatar name="Haidy Larsson" size="xl" />
        </div>

  },
  {
    name: 'With status',
    description: 'Online, away, busy, and offline indicators',
    render: () =>
    <div className="flex items-center gap-3">
          <Avatar name="Haidy" status="online" />
          <Avatar name="Mira" status="away" />
          <Avatar name="Jules" status="busy" />
          <Avatar name="Ren" status="offline" />
        </div>

  },
  {
    name: 'Rounded shape',
    description: 'Squircle variant',
    render: () => <Avatar name="Haidy Larsson" shape="rounded" size="lg" />
  }]

};
export default previews;