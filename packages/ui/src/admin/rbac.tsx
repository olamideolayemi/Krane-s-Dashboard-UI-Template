import * as React from 'react';

export type Role = 'guest' | 'editor' | 'manager' | 'admin';

const rank: Record<Role, number> = {
  guest: 0,
  editor: 1,
  manager: 2,
  admin: 3
};

export function Can({ role, currentRole, children, fallback = null }: { role: Role; currentRole: Role; children: React.ReactNode; fallback?: React.ReactNode }) {
  return rank[currentRole] >= rank[role] ? <>{children}</> : <>{fallback}</>;
}
