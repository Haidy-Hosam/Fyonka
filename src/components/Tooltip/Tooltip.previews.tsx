import React, { Component } from 'react';
import Tooltip from './index';
import Button from '../Button';
import type { ComponentPreviewModule } from '../previewTypes';
import { InfoIcon, HeartIcon } from 'lucide-react';
const previews: ComponentPreviewModule = {
  componentName: 'Tooltip',
  importPath: 'components/Tooltip',
  previews: [
  {
    name: 'On button',
    description: 'Tooltip triggered from a button',
    render: () =>
    <Tooltip content="Save this look to your collection">
          <Button
        variant="secondary"
        leftIcon={<HeartIcon className="w-4 h-4" />}>
        
            Save
          </Button>
        </Tooltip>

  },
  {
    name: 'Placements',
    description: 'Top, bottom, left, and right placements',
    render: () =>
    <div className="grid grid-cols-2 gap-6 p-8">
          <Tooltip content="Top tooltip" placement="top">
            <Button variant="tertiary" size="sm">
              Top
            </Button>
          </Tooltip>
          <Tooltip content="Right tooltip" placement="right">
            <Button variant="tertiary" size="sm">
              Right
            </Button>
          </Tooltip>
          <Tooltip content="Bottom tooltip" placement="bottom">
            <Button variant="tertiary" size="sm">
              Bottom
            </Button>
          </Tooltip>
          <Tooltip content="Left tooltip" placement="left">
            <Button variant="tertiary" size="sm">
              Left
            </Button>
          </Tooltip>
        </div>

  },
  {
    name: 'On icon',
    description: 'Tooltip on an inline icon trigger',
    render: () =>
    <div className="flex items-center gap-2 font-body text-sm text-foreground">
          Order total
          <Tooltip content="Includes shipping and taxes">
            <button
          type="button"
          aria-label="More info"
          className="text-foreground-muted hover:text-foreground transition-colors">
          
              <InfoIcon className="w-4 h-4" />
            </button>
          </Tooltip>
        </div>

  }]

};
export default previews;