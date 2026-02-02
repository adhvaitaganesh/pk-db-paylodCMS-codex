import type { Access } from 'payload';

const hasRole = (user: any, role: string) =>
  Array.isArray(user?.roles) && user.roles.includes(role);

export const isAdmin: Access = ({ req }) => hasRole(req.user, 'admin');

export const isResearcher: Access = ({ req }) =>
  hasRole(req.user, 'researcher') || hasRole(req.user, 'admin');

export const isViewer: Access = ({ req }) =>
  hasRole(req.user, 'viewer') || isResearcher({ req });

export const canReadAuthenticated: Access = ({ req }) => Boolean(req.user);

export const isOwnerOrAssigned = ({ req, doc }: { req: any; doc: any }) => {
  const userId = req.user?.id;
  if (!userId) return false;

  const ownerId = typeof doc?.createdBy === 'string' ? doc.createdBy : doc?.createdBy?.id;
  const assigned = (doc?.assignedResearchers || []).map((entry: any) =>
    typeof entry === 'string' ? entry : entry?.id,
  );

  return ownerId === userId || assigned.includes(userId);
};
