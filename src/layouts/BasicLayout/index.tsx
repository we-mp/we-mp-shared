import { Message } from '@cool/cool-ui';
import { useUnmount, useMount } from 'cool-hooks';
import React, { PropsWithChildren, useState } from 'react';

import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

// Libs
import tokenHelper from '@/libs/token';

import UiConfigProvider from '../UiConfigProvider';
import AuthLayout, { IAuthLayoutProps } from '../AuthLayout';

const Container = ({ children }: PropsWithChildren<{}>) => {
  const officialAccountDispatcher = officialAccountStore.useDispatcher();

  useMount(() => {
    officialAccountDispatcher.initData();
  });

  return <> {children}</>;
};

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
      <officialAccountStore.Provider>
        <Container>
          <AuthLayout {...props} />
        </Container>
      </officialAccountStore.Provider>
    </UiConfigProvider>
  );
};
