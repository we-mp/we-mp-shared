import { UserPermissionPopApi } from '@/subtree/shared/src/components/UserPermissionPop';
import services from '@/services';
import { usePersistFn } from 'cool-hooks';
import catchAndShowError from '../libs/catchAndShowError';
import { IGetRoleTableItem } from '../models/Member';

const usePermission = () => {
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
    getPermissionList,
    handleViewPermission,
  };
};

export default usePermission;
