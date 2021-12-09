import React, { PropsWithChildren, useState } from 'react';
import { useMount, usePersistFn } from 'cool-hooks';
import { useAuth } from 'ice';

import UserStore from '../../store/User';

import catchAndShowError from '../../libs/catchAndShowError';
import { getKeyOpenObj } from '../../libs/permission.handle';

export interface IAuthLayoutProps {
  onAuthMutate?: (auth: Record<string, boolean>) => Record<string, boolean>;
}

function AuthContent(props: PropsWithChildren<IAuthLayoutProps>) {
  const { onAuthMutate } = props;

  const userDispatch = UserStore.useDispatcher();
  const [hasInit, setHasInit] = useState(false);
  const [, setAuth] = useAuth();

  const initAuthInfo = usePersistFn((authPayload: Record<string, boolean>) => {
    console.log(onAuthMutate ? onAuthMutate(authPayload) : authPayload, authPayload);
    setAuth(onAuthMutate ? onAuthMutate(authPayload) : authPayload);
    setHasInit(true);
  });

  const getPermissionList = usePersistFn(async (roleId: number) => {
    try {
      const res = await userDispatch.initPermissionInfo(roleId);
      return res.list;
    } catch (err) {
      catchAndShowError(err);
      return [];
    }
  });

  const getRoleId = usePersistFn(async () => {
    try {
      const res = await userDispatch.initUserInfo();
      return res.roleInfo.id;
    } catch (err) {
      catchAndShowError(err);
      return -1;
    }
  });

  useMount(async () => {
    const roleId = await getRoleId();
    const permissionList = await getPermissionList(roleId);
    initAuthInfo(getKeyOpenObj(permissionList));
  });

  return <>{hasInit ? props.children : null}</>;
}

export default (props: PropsWithChildren<IAuthLayoutProps>) => {
  return (
    <UserStore.Provider>
      <AuthContent {...props} />
    </UserStore.Provider>
  );
};
