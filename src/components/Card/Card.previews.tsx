import React, { Component } from 'react';
import Card, { CardHeader, CardBody, CardFooter } from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Card',
  importPath: 'components/Card',
  previews: [
  {
    name: 'Elevated',
    description: 'Default elevated card with body content',
    render: () =>
    <div className="w-96">
          <Card>
            <h3 className="font-heading text-xl text-foreground mb-2">
              Spring Collection
            </h3>
            <p className="font-body text-sm text-foreground-muted">
              A soft palette of rose, cream, and tan inspired by morning light.
            </p>
          </Card>
        </div>

  },
  {
    name: 'With header & footer',
    description: 'Card composed with header, body, and footer',
    render: () =>
    <div className="w-96">
          <Card>
            <CardHeader>
              <h3 className="font-heading text-xl text-foreground">
                Order summary
              </h3>
              <p className="font-body text-xs text-foreground-muted mt-1">
                Order #4821
              </p>
            </CardHeader>
            <CardBody>
              <p className="font-body text-sm text-foreground-muted">
                Two items, shipping to Stockholm. Estimated arrival in 3–5 days.
              </p>
            </CardBody>
            <CardFooter>
              <button className="ml-auto font-body text-sm font-medium text-primary hover:text-primary-hover transition-colors">
                View details →
              </button>
            </CardFooter>
          </Card>
        </div>

  },
  {
    name: 'Outlined',
    description: 'Outlined variant for quiet contexts',
    render: () =>
    <div className="w-96">
          <Card variant="outlined">
            <h3 className="font-heading text-xl text-foreground mb-2">
              Quiet note
            </h3>
            <p className="font-body text-sm text-foreground-muted">
              Outlined cards keep the page airy and structured.
            </p>
          </Card>
        </div>

  },
  {
    name: 'Soft tinted',
    description: 'Soft variant on cream background',
    render: () =>
    <div className="w-96">
          <Card variant="soft">
            <h3 className="font-heading text-xl text-foreground mb-2">
              A warm welcome
            </h3>
            <p className="font-body text-sm text-foreground-muted">
              The soft variant uses the secondary cream tone for tender
              callouts.
            </p>
          </Card>
        </div>

  },
  {
    name: 'Interactive',
    description: 'Hover-lifted clickable card',
    render: () =>
    <div className="w-96">
          <Card interactive>
            <h3 className="font-heading text-xl text-foreground mb-2">
              Open project
            </h3>
            <p className="font-body text-sm text-foreground-muted">
              Hover to see the card gently lift on its shadow.
            </p>
          </Card>
        </div>

  }]

};
export default previews;