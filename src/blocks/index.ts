import { useBlockRegistry } from '@/composables/useBlockRegistry'

import TextBlock from './text/TextBlock.vue'
import TextProperties from './text/TextProperties.vue'
import { renderText } from './text/textRenderer'
import { textDefaults } from './text/schema'

import ImageBlock from './image/ImageBlock.vue'
import ImageProperties from './image/ImageProperties.vue'
import { renderImage } from './image/imageRenderer'
import { imageDefaults } from './image/schema'

import ButtonBlock from './button/ButtonBlock.vue'
import ButtonProperties from './button/ButtonProperties.vue'
import { renderButton } from './button/buttonRenderer'
import { buttonDefaults } from './button/schema'

import DividerBlock from './divider/DividerBlock.vue'
import DividerProperties from './divider/DividerProperties.vue'
import { renderDivider } from './divider/dividerRenderer'
import { dividerDefaults } from './divider/schema'

import SpacerBlock from './spacer/SpacerBlock.vue'
import SpacerProperties from './spacer/SpacerProperties.vue'
import { renderSpacer } from './spacer/spacerRenderer'
import { spacerDefaults } from './spacer/schema'

import ColumnsBlock from './columns/ColumnsBlock.vue'
import ColumnsProperties from './columns/ColumnsProperties.vue'
import { renderColumns } from './columns/columnsRenderer'
import { columnsDefaults } from './columns/schema'

import SocialBlock from './social/SocialBlock.vue'
import SocialProperties from './social/SocialProperties.vue'
import { renderSocial } from './social/socialRenderer'
import { socialDefaults } from './social/schema'

export function registerAllBlocks() {
  const { registerBlock } = useBlockRegistry()

  registerBlock({
    type: 'text',
    label: 'Text',
    icon: 'pi pi-align-left',
    defaultProps: textDefaults,
    canvasComponent: TextBlock,
    propertiesComponent: TextProperties,
    renderer: renderText,
  })

  registerBlock({
    type: 'image',
    label: 'Image',
    icon: 'pi pi-image',
    defaultProps: imageDefaults,
    canvasComponent: ImageBlock,
    propertiesComponent: ImageProperties,
    renderer: renderImage,
  })

  registerBlock({
    type: 'button',
    label: 'Button',
    icon: 'pi pi-stop',
    defaultProps: buttonDefaults,
    canvasComponent: ButtonBlock,
    propertiesComponent: ButtonProperties,
    renderer: renderButton,
  })

  registerBlock({
    type: 'divider',
    label: 'Divider',
    icon: 'pi pi-minus',
    defaultProps: dividerDefaults,
    canvasComponent: DividerBlock,
    propertiesComponent: DividerProperties,
    renderer: renderDivider,
  })

  registerBlock({
    type: 'spacer',
    label: 'Spacer',
    icon: 'pi pi-arrows-v',
    defaultProps: spacerDefaults,
    canvasComponent: SpacerBlock,
    propertiesComponent: SpacerProperties,
    renderer: renderSpacer,
  })

  registerBlock({
    type: 'columns',
    label: 'Columns',
    icon: 'pi pi-columns',
    defaultProps: columnsDefaults,
    canvasComponent: ColumnsBlock,
    propertiesComponent: ColumnsProperties,
    renderer: renderColumns,
  })

  registerBlock({
    type: 'social',
    label: 'Social Links',
    icon: 'pi pi-share-alt',
    defaultProps: socialDefaults,
    canvasComponent: SocialBlock,
    propertiesComponent: SocialProperties,
    renderer: renderSocial,
  })
}
