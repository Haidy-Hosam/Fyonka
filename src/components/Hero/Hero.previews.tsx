import Hero from './index';
import type { ComponentPreviewModule } from '../previewTypes';
const previews: ComponentPreviewModule = {
  componentName: 'Hero',
  importPath: 'components/Hero',
  previews: [
  {
    name: 'Default',
    description: 'Luxurious Fyonka hero section',
    render: () => <Hero />
  }]

};
export default previews;