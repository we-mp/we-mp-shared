import { history } from 'ice';
import { useEffect, useState } from 'react';
import { IGNORE_AUTH_PATHS } from '@/routes';
import { pathToRegexp } from 'path-to-regexp';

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
  const [isInIgnoreAuthPath, setIsInIgnoreAuthPath] = useState(false);

  useEffect(() => {
    const onHistoryChange = () => {
      setIsInIgnoreAuthPath(getIsInIgnoreAuthPath());
    };

    const unListen = history.listen(onHistoryChange);

    onHistoryChange();

    return () => {
      unListen();
    };
  }, []);

  return [isInIgnoreAuthPath, getIsInIgnoreAuthPath] as const;
};
