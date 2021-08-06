import { useState } from 'react';
import { event } from '@ice/stark-data';
import { useMount, usePersistFn, useUnmount } from 'cool-hooks';

import tokenHelper from '@/libs/token';
import { LoginPopupApi } from '@/subtree/shared/src/components/LoginPopup';

export default () => {
  const [hasShow, setHasShow] = useState(false);

  const showLoginPopup = usePersistFn(() => {
    if (hasShow) return;
    setHasShow(true);

    // STEP: 清除本地token
    tokenHelper.clearToken();

    // STEP: 清除adminCode
    window.localStorage.removeItem('adminCode');

    // STEP: 显示登录
    LoginPopupApi({
      onSuccess: () => {
        history.go(0);
      },
      onClose: () => {
        setHasShow(false);
      },
    });
  });

  useMount(() => {
    event.on('showLoginPopup', showLoginPopup);
  });

  useUnmount(() => {
    event.off('showLoginPopup', showLoginPopup);
  });
};
