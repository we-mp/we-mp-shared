import { history } from 'ice';
import { event } from '@ice/stark-data';
import { useMount } from 'cool-hooks';
import React, { PropsWithChildren, useEffect, useState } from 'react';

import OfficialAccountStore from '../../store/OfficialAccount';

// Libs
import tokenHelper from '@/libs/token';
import useOfficialId from '../../hooks/useOfficialId';

import styles from './index.module.scss';

function Container(props) {
  const [officialId] = useOfficialId();

  return (
    <div className={styles.Layout}>
      <div className={styles.Main}>{officialId > -1 ? props.children : null}</div>
    </div>
  );
}

const WaitForInit = ({ children }: PropsWithChildren<{}>) => {
  const officialAccountState = OfficialAccountStore.useState();
  const officialAccountDispatcher = OfficialAccountStore.useDispatcher();

  useMount(() => {
    officialAccountDispatcher.initData();
  });

  return <>{officialAccountState.list.length ? <Container>{children}</Container> : null}</>;
};

function onAppHistoryRequestChange(payload: { method: 'push'; path: string; jumpOutside: boolean }) {
  const { method, path, jumpOutside } = payload;

  if (jumpOutside) {
    history[method]('/jump', {
      payload,
    });
    return;
  }

  history[method](path);
}

export default (props: PropsWithChildren<{}>) => {
  const [hasInitToken, setHasInitToken] = useState(false);

  useEffect(() => {
    event.on('history', onAppHistoryRequestChange);
    return () => {
      event.off('history', onAppHistoryRequestChange);
    };
  }, []);

  useMount(() => {
    tokenHelper.initToken().then(() => {
      setHasInitToken(true);
    });
  });

  return (
    <>
      {hasInitToken ? (
        <OfficialAccountStore.Provider>
          <WaitForInit>{props.children}</WaitForInit>
        </OfficialAccountStore.Provider>
      ) : null}
    </>
  );
};
