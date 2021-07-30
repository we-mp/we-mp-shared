import { event } from '@ice/stark-data';
import { useMount, usePersistFn, useUnmount } from 'cool-hooks';

import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

export default () => {
  const officialAccountDispatcher = officialAccountStore.useDispatcher();

  /**
   * 刷新公众号列表
   */
  const handleUpdateOfficialList = usePersistFn(() => {
    officialAccountDispatcher.initData();
  });

  useMount(() => {
    event.on('updateOfficialList', handleUpdateOfficialList);
  });

  useUnmount(() => {
    event.off('updateOfficialList', handleUpdateOfficialList);
  });
};
