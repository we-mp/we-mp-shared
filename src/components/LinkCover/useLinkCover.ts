import { useState } from 'react';
import { usePersistFn } from 'cool-hooks';

import services from '@/services';

// Libs
import catchAndShowError from '../../libs/catchAndShowError';

export default () => {
  const [linkState, setLinkState] = useState({
    coverVisible: false,
    masterInfo: {
      id: -1,
      name: '',
    },
  });

  const initLinkState = usePersistFn(async (id: number) => {
    if (id <= 0) return;

    try {
      const { data: res } = await services.linkOfficial.check(id);
      setLinkState({
        coverVisible: res.haveRelation && id !== res.masterInfo.id,
        masterInfo: {
          id: res.masterInfo.id,
          name: res.masterInfo.nickname,
        },
      });
    } catch (err) {
      catchAndShowError(err);
    }
  });

  const cancelLink = usePersistFn(async (slaveId: number, onSuccess?: () => void) => {
    try {
      // STEP: 取消关联
      await services.linkOfficial.cancel(linkState.masterInfo.id, slaveId);

      // STEP: 获取分组信息
      const groupInfo = await services.groupOfficial.getGroupInfoById(slaveId);

      // STEP: 移出分组
      await services.groupOfficial.moveOut(groupInfo.id, [slaveId]);

      // NOTICE: 如果只有影子组只有一个的时候，会自动取消影子组

      // // STEP: 如果当前小于2个则取消影子组
      // console.log(groupInfo);
      // if (groupInfo.officialInfoList.length === 2) {
      //   await services.linkOfficial.cancelGroup(groupInfo.masterId);
      // }

      initLinkState(slaveId);
      onSuccess?.();
    } catch (err) {
      catchAndShowError(err);
    }
  });

  return {
    linkState,
    initLinkState,
    cancelLink,
  };
};
