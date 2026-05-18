import React, { Component } from 'react';
import Input from './index';
import type { ComponentPreviewModule } from '../previewTypes';
import { SearchIcon, MailIcon, CheckIcon } from 'lucide-react';
const previews: ComponentPreviewModule = {
  componentName: 'Input',
  importPath: 'components/Input',
  previews: [
  {
    name: 'Default',
    description: 'Input with label and placeholder',
    render: () =>
    <div className="w-80">
          <Input label="Full name" placeholder="Haidy Larsson" />
        </div>

  },
  {
    name: 'With helper text',
    description: 'Input with supportive description',
    render: () =>
    <div className="w-80">
          <Input
        label="Email"
        placeholder="you@haidy.studio"
        helperText="We'll never share your email."
        leftIcon={<MailIcon className="w-4 h-4" />} />
      
        </div>

  },
  {
    name: 'Error state',
    description: 'Input with validation error',
    render: () =>
    <div className="w-80">
          <Input
        label="Password"
        type="password"
        defaultValue="123"
        errorText="Password must be at least 8 characters." />
      
        </div>

  },
  {
    name: 'Success state',
    description: 'Input with validated value',
    render: () =>
    <div className="w-80">
          <Input
        label="Username"
        defaultValue="haidy"
        successText="Username is available."
        rightIcon={<CheckIcon className="w-4 h-4" />} />
      
        </div>

  },
  {
    name: 'With icon',
    description: 'Search input with leading icon',
    render: () =>
    <div className="w-80">
          <Input
        placeholder="Search projects…"
        leftIcon={<SearchIcon className="w-4 h-4" />} />
      
        </div>

  },
  {
    name: 'Disabled',
    description: 'Disabled state',
    render: () =>
    <div className="w-80">
          <Input label="Workspace" defaultValue="Haidy's Workspace" disabled />
        </div>

  }]

};
export default previews;