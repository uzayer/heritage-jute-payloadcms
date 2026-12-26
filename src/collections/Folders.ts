import type { CollectionConfig } from 'payload'

import { authenticated } from '../access/authenticated'

/** Folders for organising Media in the admin panel. Keeps the slug Payload v3 gave its built-in one. */
export const Folders: CollectionConfig = {
  slug: 'payload-folders',
  // v3's field name. Payload applies it to Media's folder field too, so the existing `folder_id`
  // columns carry over and the media table is not rebuilt.
  folders: { parentFieldName: 'folder' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: { useAsTitle: 'name' },
  labels: { plural: 'Folders', singular: 'Folder' },
  fields: [{ name: 'name', type: 'text', required: true, label: 'Folder Name' }],
  versions: false,
  authorship: false,
}
