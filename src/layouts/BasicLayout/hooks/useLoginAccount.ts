import tokenHelper from '@/libs/token';
import services from '@/services';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import { IUserAccountInfo, IUserRoleInfo } from '@/subtree/shared/src/models/User';
import { usePersistFn } from 'ahooks';
import { useState } from 'react';

export default () => {
  const [accountList, setAccountList] = useState<Array<{ account: IUserAccountInfo; role: IUserRoleInfo }>>([]);

  const initData = usePersistFn(async () => {
    try {
      const res = await services.login.getAccountList();
      setAccountList(res.data.list);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  const changeAccount = usePersistFn(async (accountId: number) => {
    try {
      const res = await services.login.changeAccount(accountId);
      tokenHelper.clearToken();
      tokenHelper.saveToken(res.data.token);
      history.go(0);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  const createAccount = usePersistFn(async () => {
    try {
      const res = await services.login.createAccount();
      tokenHelper.clearToken();
      tokenHelper.saveToken(res.data.token);
      history.go(0);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  return {
    accountList,
    initData,
    changeAccount,
    createAccount,
  };
};
