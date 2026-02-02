import type { CollectionConfig } from 'payload';
import { canReadAuthenticated, isAdmin, isOwnerOrAssigned, isResearcher } from '../access/roles';
import { setCreatedBy } from '../hooks/setCreatedBy';

export const Drugs: CollectionConfig = {
  slug: 'drugs',
  admin: {
    useAsTitle: 'name',
  },
  access: {
    create: isResearcher,
    delete: isAdmin,
    read: canReadAuthenticated,
    update: ({ req, doc }) =>
      isAdmin({ req }) || (isResearcher({ req }) && isOwnerOrAssigned({ req, doc })),
  },
  hooks: {
    beforeChange: [setCreatedBy],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'chemical_id',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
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
