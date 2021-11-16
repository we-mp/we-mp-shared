import { Message } from '@cool/cool-ui';
import { useUnmount, useMount } from 'cool-hooks';
import React, { PropsWithChildren, useState } from 'react';

// Libs
import tokenHelper from '@/libs/token';
import UiConfigProvider from '../UiConfigProvider';

export default (props: PropsWithChildren<{}>) => {
  const [hasInitToken, setHasInitToken] = useState(false);

  useMount(() => {
    tokenHelper.initToken().then(() => {
      setHasInitToken(true);
    });
  });

  useUnmount(() => {
    Message.hide();
  });

  return (
    <UiConfigProvider>
      <>{hasInitToken ? props.children : null}</>
    </UiConfigProvider>
  );
};
