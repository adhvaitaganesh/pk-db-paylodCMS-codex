import type { BeforeChangeHook } from 'payload';

export const setCreatedBy: BeforeChangeHook = ({ req, data, operation }) => {
  if (operation === 'create' && req.user?.id) {
    return {
      ...data,
      createdBy: req.user.id,
    };
  }

  return data;
};
