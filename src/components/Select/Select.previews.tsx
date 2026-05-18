import React, { useState, Component } from 'react';
import Select from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const fabrics = [
{
  label: 'Linen',
  value: 'linen'
},
{
  label: 'Silk',
  value: 'silk'
},
{
  label: 'Cotton',
  value: 'cotton'
},
{
  label: 'Wool',
  value: 'wool'
},
{
  label: 'Cashmere (out of stock)',
  value: 'cashmere',
  disabled: true
}];

const previews: ComponentPreviewModule = {
  componentName: 'Select',
  importPath: 'components/Select',
  previews: [
  {
    name: 'Default',
    description: 'Select with placeholder',
    render: () =>
    <div className="w-80">
          <Select
        label="Fabric"
        options={fabrics}
        placeholder="Choose a fabric" />
      
        </div>

  },
  {
    name: 'Controlled',
    description: 'Controlled select with value state',
    render: () => {
      const [value, setValue] = useState('silk');
      return (
        <div className="w-80">
            <Select
            label="Fabric"
            options={fabrics}
            value={value}
            onChange={setValue}
            helperText={`Currently selected: ${value}`} />
          
          </div>);

    }
  },
  {
    name: 'With error',
    description: 'Validation error state',
    render: () =>
    <div className="w-80">
          <Select
        label="Fabric"
        options={fabrics}
        placeholder="Choose a fabric"
        errorText="Please select a fabric to continue." />
      
        </div>

  },
  {
    name: 'Disabled',
    description: 'Disabled select',
    render: () =>
    <div className="w-80">
          <Select
        label="Fabric"
        options={fabrics}
        defaultValue="linen"
        disabled />
      
        </div>

  },
  {
    name: 'With disabled option',
    description: 'Some options can be disabled inline',
    render: () =>
    <div className="w-80">
          <Select label="Fabric" options={fabrics} defaultValue="cotton" />
        </div>

  }]

};
export default previews;