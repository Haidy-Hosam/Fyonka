import React, { useState, Component } from 'react';
import Modal from './index';
import Button from '../Button';
import Input from '../Input';
import type { ComponentPreviewModule } from '../previewTypes';
function ModalDemo({
  triggerLabel,
  ...modalProps


}: {triggerLabel: string;} & Omit<ComponentProps<typeof Modal>, 'open' | 'onClose'>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{triggerLabel}</Button>
      <Modal open={open} onClose={() => setOpen(false)} {...modalProps} />
    </>);

}
const previews: ComponentPreviewModule = {
  componentName: 'Modal',
  importPath: 'components/Modal',
  previews: [
  {
    name: 'Confirmation',
    description: 'Simple confirmation dialog',
    render: () => {
      const [open, setOpen] = useState(false);
      return (
        <>
            <Button onClick={() => setOpen(true)}>Delete project</Button>
            <Modal
            open={open}
            onClose={() => setOpen(false)}
            title="Delete project?"
            description="This action cannot be undone. The project will be removed for everyone."
            footer={
            <>
                  <Button variant="ghost" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setOpen(false)}>Yes, delete</Button>
                </>
            } />
          
          </>);

    }
  },
  {
    name: 'With form',
    description: 'Modal containing a small form',
    render: () => {
      const [open, setOpen] = useState(false);
      return (
        <>
            <Button variant="secondary" onClick={() => setOpen(true)}>
              Invite teammate
            </Button>
            <Modal
            open={open}
            onClose={() => setOpen(false)}
            title="Invite a teammate"
            description="They'll get an email with access to this workspace."
            footer={
            <>
                  <Button variant="ghost" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setOpen(false)}>Send invite</Button>
                </>
            }>
            
              <div className="space-y-4 pt-2">
                <Input label="Full name" placeholder="Mira Okafor" />
                <Input label="Email" placeholder="mira@haidy.studio" />
              </div>
            </Modal>
          </>);

    }
  },
  {
    name: 'Large detail view',
    description: 'Large modal for richer content',
    render: () =>
    <ModalDemo
      triggerLabel="View details"
      title="Spring 2026 lookbook"
      description="A short story about morning light, linen, and rose tones."
      size="lg">
      
          <div className="space-y-3 pt-2">
            <p>
              The collection began with a single piece of fabric left in a
              sunlit window — soft, wrinkled, and quietly luminous.
            </p>
            <p>
              Every choice afterwards followed that mood: gentle pinks,
              weathered tans, and the cool calm of cream.
            </p>
          </div>
        </ModalDemo>

  }]

};
export default previews;