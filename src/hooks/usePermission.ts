import { UserPermissionPopApi } from '@/subtree/shared/src/components/UserPermissionPop';
import services from '@/services';
import { usePersistFn } from 'cool-hooks';
import catchAndShowError from '../libs/catchAndShowError';
import { IGetMemberGroupTableItem, IRolePermissionItem } from '../models/Member';
import UserStore from '../store/User';

function loop(list: IRolePermissionItem[], key: string): boolean {
  let result = false;

  for (let j = 0, jLen = list.length; j < jLen; j += 1) {
    const item = list[j];

    if (item.key === key) {
      if (item.open) {
        result = true;
      }
    } else if (item.child) {
      result = loop(item.child, key);
    }

    // STEP: 结束条件
    if (result) break;
  }

  return result;
}

const usePermission = () => {
  const userState = UserStore.useState();

  const checkPermission = usePersistFn((key: string) => {
    const permissionList = userState.permissionInfo.list;

    return loop(permissionList, key);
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

  const handleViewPermission = usePersistFn(async (item: IGetMemberGroupTableItem) => {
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
