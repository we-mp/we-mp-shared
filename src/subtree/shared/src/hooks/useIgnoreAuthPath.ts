import { useEffect, useState } from 'react';
import { pathToRegexp } from 'path-to-regexp';

import { history } from 'ice';
import { IGNORE_AUTH_PATHS } from '@/routes';

function getIsInIgnoreAuthPath() {
  const { pathname } = history.location;
  // NOTICE: 部分子应用可能没有设置
  const paths = IGNORE_AUTH_PATHS ?? [];

  const isIgnore = paths.some((item) => {
    const regexp = pathToRegexp(item);
    return regexp.exec(pathname) !== null;
  });

  return isIgnore;
}

export default () => {
  const [isInIgnoreAuthPath, setIsInIgnoreAuthPath] = useState(getIsInIgnoreAuthPath);

  useEffect(() => {
    const onHistoryChange = () => {
      setIsInIgnoreAuthPath(getIsInIgnoreAuthPath());
    };
    onHistoryChange();

    const unListen = history.listen(onHistoryChange);
    return () => {
      unListen();
    };
  }, []);

  return [isInIgnoreAuthPath];
};
