import { CollectionConfig } from 'payload'
import {
  rebuildAfterChange,
  rebuildAfterDelete,
} from './hooks/triggerRebuild'

export const Serie: CollectionConfig = {
  slug: 'serie',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      label: 'Nom de la série',
      type: 'text',
      required: true,
    },
    {
      name: 'photos',
      label: 'Photos associées',
      type: 'join',
      collection: 'photography',
      on: 'serie',
    },
  ],
  hooks: {
    afterChange: [rebuildAfterChange],
    afterDelete: [rebuildAfterDelete],
  },
}
