import type { CollectionConfig } from 'payload';
import { isAdmin, isResearcher, isViewer } from '../access/roles';
import { setCreatedBy } from '../hooks/setCreatedBy';

export const AccessRequests: CollectionConfig = {
  slug: 'access-requests',
  admin: {
    useAsTitle: 'status',
  },
  access: {
    create: isViewer,
    delete: isAdmin,
    read: ({ req }) => {
      if (isAdmin({ req }) || isResearcher({ req })) return true;
      if (!req.user) return false;
      return {
        requestedBy: {
          equals: req.user.id,
        },
      };
    },
    update: ({ req }) => isAdmin({ req }) || isResearcher({ req }),
  },
  hooks: {
    beforeChange: [setCreatedBy],
  },
  fields: [
    {
      name: 'study',
      type: 'relationship',
      relationTo: 'studies',
      required: true,
    },
    {
      name: 'message',
      type: 'textarea',
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      options: ['pending', 'approved', 'rejected'],
    },
    {
      name: 'requestedBy',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
  ],
};
