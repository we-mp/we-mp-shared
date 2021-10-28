import { useMount, usePersistFn } from 'ahooks';
import catchAndShowError from '../libs/catchAndShowError';
import linkApplicationPermission from '../libs/linkApplicationPermission';
import { IApplicationItemInfo } from '../models/Application';

export default ({ getInfo }: { getInfo: () => Promise<IResponse<IApplicationItemInfo>> }) => {
  const initApplicationState = usePersistFn(async () => {
    try {
      const res = await getInfo();
      if (res.data.status === 'open') return;
      linkApplicationPermission(res.data);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  useMount(() => {
    initApplicationState();
  });

  return {
    initApplicationState,
  };
};
