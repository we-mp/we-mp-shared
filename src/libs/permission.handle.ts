import { IRolePermissionItem } from '../models/Member';

function getKeyOpenObj(list: IRolePermissionItem[]): Record<string, boolean> {
  return list.reduce(
    (pre, item) => ({ ...pre, [item.key]: item.open, ...(item.child ? getKeyOpenObj(item.child) : {}) }),
    {},
  );
}

function findKeyOpen(key: string, list: IRolePermissionItem[]) {
  return getKeyOpenObj(list)[key];
}

export { getKeyOpenObj, findKeyOpen };
