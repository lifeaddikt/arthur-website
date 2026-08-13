import type { CollectionConfig } from 'payload'
import { getPlaiceholder } from 'plaiceholder'
import {
  rebuildAfterChange,
  rebuildAfterDelete,
} from './hooks/triggerRebuild'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'blurDataURL',
      type: 'text',
      admin: {
        hidden: true,
      },
    },
  ],
  upload: {
    adminThumbnail: 'thumbnail',
    imageSizes: [
      {
        name: 'thumbnail',
        width: 200,
        position: 'centre',
      },
    ],
    mimeTypes: ['image/*'],
    // Masters d'archive : ce fichier n'est jamais servi tel quel au visiteur,
    // Astro en dérive les variants au build. On garde donc de la marge.
    formatOptions: {
      format: 'webp',
      options: {
        quality: 92,
        effort: 6,
      },
    },
    resizeOptions: {
      width: 3000,
      height: 3000,
      fit: 'inside',
      withoutEnlargement: true,
    },
  },
  hooks: {
    beforeChange: [
      async ({ data, req, operation }) => {
        if ((operation === 'create' || operation === 'update') && req.file) {
          const base64 = await getPlaiceholder(req.file.data)
          data.blurDataURL = base64.base64
        }
      },
    ],
    afterChange: [rebuildAfterChange],
    afterDelete: [rebuildAfterDelete],
  },
}
