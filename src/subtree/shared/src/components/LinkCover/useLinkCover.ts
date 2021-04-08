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

  const cancelLink = usePersistFn(async (id: number, onSuccess?: () => void) => {
    try {
      await services.linkOfficial.cancel(linkState.masterInfo.id, id);
      initLinkState(id);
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
