import { Message } from '@cool/cool-ui';
import { useUnmount, useMount } from 'cool-hooks';
import React, { PropsWithChildren, useState } from 'react';

// Libs
import tokenHelper from '@/libs/token';

import UiConfigProvider from '../UiConfigProvider';
import AuthLayout, { IAuthLayoutProps } from '../AuthLayout';

export default (props: PropsWithChildren<{ onAuthMutate?: IAuthLayoutProps['onAuthMutate'] }>) => {
  const [hasInitToken, setHasInitToken] = useState(false);

  useMount(() => {
    tokenHelper.initToken().then(() => {
      setHasInitToken(true);
    });
  });

  useUnmount(() => {
    Message.hide();
  });

  if (!hasInitToken) return null;

  return (
    <UiConfigProvider>
      <AuthLayout {...props} />
    </UiConfigProvider>
  );
};
