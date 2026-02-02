import type { CollectionConfig } from 'payload';
import {
  canReadAuthenticated,
  isAdmin,
  isOwnerOrAssigned,
  isResearcher,
} from '../access/roles';
import { extractXlsxMetadata } from '../hooks/extractXlsxMetadata';
import { setCreatedBy } from '../hooks/setCreatedBy';

export const Datasets: CollectionConfig = {
  slug: 'datasets',
  admin: {
    useAsTitle: 'filename',
  },
  upload: {
    staticDir: 'media',
    mimeTypes: [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/pdf',
      'image/*',
    ],
  },
  access: {
    create: isResearcher,
    delete: isAdmin,
    read: canReadAuthenticated,
    update: async ({ req, doc }) => {
      if (isAdmin({ req })) return true;
      if (!isResearcher({ req })) return false;

      const studyId =
        typeof doc?.study === 'string' ? doc.study : doc?.study?.id;

      if (studyId) {
        const study = await req.payload.findByID({
          collection: 'studies',
          id: studyId,
        });
        if (study?.locked) return false;
      }

      return isOwnerOrAssigned({ req, doc });
    },
  },
  hooks: {
    beforeChange: [setCreatedBy, extractXlsxMetadata],
  },
  fields: [
    {
      name: 'study',
      type: 'relationship',
      relationTo: 'studies',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'extractedMetadata',
      type: 'json',
    },
    {
      name: 'createdBy',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
    {
      name: 'assignedResearchers',
      type: 'relationship',
      relationTo: 'users',
      hasMany: true,
      admin: {
        position: 'sidebar',
      },
    },
  ],
};
