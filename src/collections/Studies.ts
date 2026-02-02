import type { CollectionConfig } from 'payload';
import {
  canReadAuthenticated,
  isAdmin,
  isOwnerOrAssigned,
  isResearcher,
} from '../access/roles';
import { setCreatedBy } from '../hooks/setCreatedBy';
import StatusBadge from '../admin/components/StatusBadge';

export const Studies: CollectionConfig = {
  slug: 'studies',
  admin: {
    useAsTitle: 'title',
  },
  access: {
    create: isResearcher,
    delete: isAdmin,
    read: canReadAuthenticated,
    update: ({ req, doc }) => {
      if (isAdmin({ req })) return true;
      if (!isResearcher({ req })) return false;
      if (doc?.locked) return false;
      return isOwnerOrAssigned({ req, doc });
    },
  },
  hooks: {
    beforeChange: [setCreatedBy],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'drug',
      type: 'relationship',
      relationTo: 'drugs',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'locked',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        components: {
          Cell: StatusBadge,
        },
      },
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
