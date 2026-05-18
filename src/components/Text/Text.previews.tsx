import React, { Component } from 'react';
import Text from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Text',
  importPath: 'components/Text',
  previews: [
  {
    name: 'Headings',
    description: 'Heading scale from display to h4',
    render: () =>
    <div className="space-y-3">
          <Text variant="display">A studio of soft details</Text>
          <Text variant="h1">A studio of soft details</Text>
          <Text variant="h2">A studio of soft details</Text>
          <Text variant="h3">A studio of soft details</Text>
          <Text variant="h4">A studio of soft details</Text>
        </div>

  },
  {
    name: 'Body & subtitle',
    description: 'Subtitle, body, and large body text',
    render: () =>
    <div className="space-y-3 max-w-xl">
          <Text variant="subtitle">
            A delicate balance of warmth and structure.
          </Text>
          <Text variant="body-lg">
            Haidy's Workspace pairs editorial serifs with friendly sans-serif
            paragraphs to keep long reads inviting.
          </Text>
          <Text variant="body">
            Body copy uses Poppins at a comfortable rhythm. Tone variants help
            create hierarchy without raising the volume.
          </Text>
        </div>

  },
  {
    name: 'Caption & overline',
    description: 'Small supporting labels',
    render: () =>
    <div className="space-y-2">
          <Text variant="overline" tone="muted">
            Featured collection
          </Text>
          <Text variant="caption" tone="subtle">
            Updated 2 hours ago
          </Text>
        </div>

  },
  {
    name: 'Tones',
    description: 'Color tones applied to body text',
    render: () =>
    <div className="space-y-2">
          <Text tone="default">Default tone for primary content.</Text>
          <Text tone="muted">Muted tone for supportive content.</Text>
          <Text tone="subtle">Subtle tone for tertiary content.</Text>
          <Text tone="primary">Primary tone for emphasis.</Text>
        </div>

  }]

};
export default previews;