import { useHistory } from 'ice';
import { useEffect, useState } from 'react';
import { IGNORE_AUTH_PATHS } from '@/routes';
import { pathToRegexp } from 'path-to-regexp';
import { usePersistFn } from 'cool-hooks';

export default () => {
  const history = useHistory();

  const getIsInIgnoreAuthPath = usePersistFn(() => {
    const { pathname } = history.location;
    // NOTICE: 部分子应用可能没有设置
    const paths = IGNORE_AUTH_PATHS ?? [];

    const isIgnore = paths.some((item) => {
      const regexp = pathToRegexp(item);
      return regexp.exec(pathname) !== null;
    });

    return isIgnore;
  });

  const [isInIgnoreAuthPath, setIsInIgnoreAuthPath] = useState(getIsInIgnoreAuthPath);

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

  return [isInIgnoreAuthPath];
};
