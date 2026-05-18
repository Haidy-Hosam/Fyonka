import React, { Component } from 'react';
import Link from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Link',
  importPath: 'components/Link',
  previews: [
  {
    name: 'Default',
    description: 'Standard link with hover underline',
    render: () => <Link href="#">View your workspace</Link>
  },
  {
    name: 'Inline in paragraph',
    description: 'Link embedded inside body copy',
    render: () =>
    <p className="font-body text-sm text-foreground-muted max-w-md">
          You can update your preferences at any time from{' '}
          <Link href="#" variant="inline">
            account settings
          </Link>{' '}
          or reach out to support.
        </p>

  },
  {
    name: 'Subtle',
    description: 'Quieter link tone for dense lists',
    render: () =>
    <div className="space-y-1">
          <Link href="#" variant="subtle">
            Recent: Spring lookbook
          </Link>
          <br />
          <Link href="#" variant="subtle">
            Recent: Press kit v3
          </Link>
        </div>

  },
  {
    name: 'Standalone CTA',
    description: 'Standalone link with arrow',
    render: () =>
    <Link href="#" variant="standalone">
          Read the studio journal <span aria-hidden>→</span>
        </Link>

  },
  {
    name: 'External',
    description: 'Opens in a new tab with indicator',
    render: () =>
    <Link href="https://example.com" external>
          Visit the press page
        </Link>

  }]

};
export default previews;