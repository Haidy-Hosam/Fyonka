import React, { Component } from 'react';
import Button from './index';
import type { ComponentPreviewModule } from '../previewTypes';
import { HeartIcon, ArrowRightIcon } from 'lucide-react';
const previews: ComponentPreviewModule = {
  componentName: 'Button',
  importPath: 'components/Button',
  previews: [
  {
    name: 'Primary',
    description: 'Default primary action button',
    render: () => <Button>Save changes</Button>
  },
  {
    name: 'Secondary',
    description: 'Soft secondary button',
    render: () => <Button variant="secondary">Cancel</Button>
  },
  {
    name: 'Tertiary outline',
    description: 'Outlined tertiary button',
    render: () => <Button variant="tertiary">Learn more</Button>
  },
  {
    name: 'Ghost',
    description: 'Minimal ghost button',
    render: () => <Button variant="ghost">Dismiss</Button>
  },
  {
    name: 'With icons',
    description: 'Button with leading and trailing icons',
    render: () =>
    <Button
      leftIcon={<HeartIcon className="w-4 h-4" />}
      rightIcon={<ArrowRightIcon className="w-4 h-4" />}>
      
          Continue
        </Button>

  },
  {
    name: 'Sizes',
    description: 'Small, medium, and large buttons',
    render: () =>
    <div className="flex items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>

  },
  {
    name: 'Loading',
    description: 'Loading state with spinner',
    render: () => <Button isLoading>Saving</Button>
  },
  {
    name: 'Disabled',
    description: 'Disabled state',
    render: () => <Button disabled>Disabled</Button>
  }]

};
export default previews;