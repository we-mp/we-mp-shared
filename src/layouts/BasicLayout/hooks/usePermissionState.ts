import usePermission from '@/subtree/shared/src/hooks/usePermission';
import UserStore from '@/subtree/shared/src/store/User';
import { usePersistFn } from 'cool-hooks';
import { useEffect, useState } from 'react';

const usePermissionState = ({ key }: { key: string }) => {
  const [open, setOpen] = useState(false);
  const { checkPermission } = usePermission();
  const userState = UserStore.useState();

  const initEditVisible = usePersistFn(() => {
    setOpen(checkPermission(key));
  });

  useEffect(() => {
    initEditVisible();
  }, [initEditVisible, userState.permissionInfo.list]);

  return {
    open,
  };
};

export default usePermissionState;
