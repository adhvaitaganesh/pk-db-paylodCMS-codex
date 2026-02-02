import type { CollectionConfig } from 'payload';
import { isAdmin } from '../access/roles';

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: ({ req }) => Boolean(req.user),
    update: ({ req, id }) => isAdmin({ req }) || req.user?.id === id,
  },
  admin: {
    useAsTitle: 'email',
  },
  fields: [
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      defaultValue: ['viewer'],
      options: ['admin', 'researcher', 'viewer'],
      required: true,
    },
  ],
};
