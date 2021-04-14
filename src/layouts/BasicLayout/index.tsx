import { useMount } from 'react-use';
import React, { PropsWithChildren, useState } from 'react';

// Libs
import tokenHelper from '@/libs/token';

export default (props: PropsWithChildren<{}>) => {
  const [hasInitToken, setHasInitToken] = useState(false);

  useMount(() => {
    tokenHelper.initToken().then(() => {
      setHasInitToken(true);
    });
  });

  return <>{hasInitToken ? props.children : null}</>;
};
