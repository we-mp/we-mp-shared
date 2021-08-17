import { UserPermissionPopApi } from '@/subtree/shared/src/components/UserPermissionPop';
import services from '@/services';
import { usePersistFn } from 'cool-hooks';
import catchAndShowError from '../libs/catchAndShowError';
import { IGetRoleTableItem } from '../models/Member';
import UserStore from '../store/User';

const usePermission = () => {
  const userState = UserStore.useState();

  const checkPermission = usePersistFn((key: string) => {
    const permissionList = userState.permissionInfo.list;
    let open = false;
    for (let i = 0, len = permissionList.length; i < len; i += 1) {
      const item = permissionList[i];
      if (item.key === key) {
        open = item.open;
        break;
      }

      if (!item.child || item.child.length <= 0) continue;

      for (let j = 0, jLen = item.child?.length; j < jLen; j += 1) {
        const itemItem = item.child[j];
        if (itemItem.key === key) {
          open = itemItem.open;
          break;
        }
      }
    }

    return open;
  });

  const getPermissionList = usePersistFn(async (roleId: number) => {
    try {
      const res = await services.member.getRolePermissionList(roleId);
      return res.data.list;
    } catch (err) {
      catchAndShowError(err);
      return [];
    }
  });

  const handleViewPermission = usePersistFn(async (item: IGetRoleTableItem) => {
    const result = await getPermissionList(item.id);
    UserPermissionPopApi({
      list: result,
      title: `${item.name} 权限`,
    });
  });

  return {
    checkPermission,
    getPermissionList,
    handleViewPermission,
  };
};

export default usePermission;
