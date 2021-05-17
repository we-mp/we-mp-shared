import { Message } from '@cool/cool-ui';
import { useUnmount, useMount } from 'cool-hooks';
import React, { PropsWithChildren, useState } from 'react';

import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

// Libs
import tokenHelper from '@/libs/token';

const Container = ({ children }: PropsWithChildren<{}>) => {
  const officialAccountDispatcher = officialAccountStore.useDispatcher();

  useMount(() => {
    officialAccountDispatcher.initData();
  });

  return <> {children}</>;
};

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
    <>
      {hasInitToken ? (
        <officialAccountStore.Provider>
          <Container>{props.children}</Container>
        </officialAccountStore.Provider>
      ) : null}
    </>
  );
};
