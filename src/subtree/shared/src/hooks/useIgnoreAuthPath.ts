import { getHistory } from 'ice';
import { useEffect, useState } from 'react';
import { pathToRegexp } from 'path-to-regexp';

import { IGNORE_AUTH_PATHS } from '@/routes';

export function getIsInIgnoreAuthPath(pathname: string) {
  // NOTICE: 部分子应用可能没有设置
  const paths = IGNORE_AUTH_PATHS ?? [];

  const isIgnore = paths.some((item) => {
    const regexp = pathToRegexp(item);
    return regexp.exec(pathname) !== null;
  });

  return isIgnore;
}

export default () => {
  const [isInIgnoreAuthPath, setIsInIgnoreAuthPath] = useState(() => {
    return getIsInIgnoreAuthPath(getHistory().location.pathname);
  });

  useEffect(() => {
    const history = getHistory();
    const onHistoryChange = () => {
      setIsInIgnoreAuthPath(getIsInIgnoreAuthPath(history.location.pathname));
    };
    onHistoryChange();

    const unListen = history.listen(onHistoryChange);
    return () => {
      unListen();
    };
  }, []);

  return [isInIgnoreAuthPath];
};
