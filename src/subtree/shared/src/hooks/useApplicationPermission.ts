import { useMount, usePersistFn } from 'ahooks';
import linkApplicationPermission from '../libs/linkApplicationPermission';
import { IApplicationItemInfo } from '../models/Application';

export default ({
  applicationName,
  getInfo,
}: {
  applicationName: string;
  getInfo: () => Promise<IResponse<IApplicationItemInfo>>;
}) => {
  const initApplicationState = usePersistFn(async () => {
    try {
      const res = await getInfo();
      if (res.data.status === 'open') return;
      linkApplicationPermission(res.data);
    } catch (err) {
      linkApplicationPermission({
        name: applicationName,
        imgUrl: '',
        status: 'stop',
        accountName: '',
      });
    }
  });

  useMount(() => {
    initApplicationState();
  });

  return {
    initApplicationState,
  };
};
