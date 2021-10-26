import { useHistory } from 'ice';
import { Message } from '@cool/cool-ui';
import { event } from '@ice/stark-data';
import { useUpdateEffect, useMount, useSearchQuery, useUnmount, usePersistFn } from 'cool-hooks';
import React, { PropsWithChildren, useCallback, useEffect, useState } from 'react';

import UserStore from '../../store/User';
import OfficialAccountStore from '../../store/OfficialAccount';

// Libs
import tokenHelper from '@/libs/token';

import styles from './index.module.scss';
import useIgnoreAuthPath from '../../hooks/useIgnoreAuthPath';

function Container(props: PropsWithChildren<{}>) {
  const [query] = useSearchQuery({
    id: -1,
  });
  const [current, setCurrent] = useState(-1);

  const UserStoreDispatcher = UserStore.useDispatcher();

  const initData = useCallback(() => {
    setCurrent(Number(query.id));
  }, [query.id]);

  useUpdateEffect(() => {
    initData();
  }, [query.id, initData]);

  useMount(() => {
    if (Number(query.id) === -1) {
      return;
    }
    initData();
    UserStoreDispatcher.initUserInfo();
  });

  return (
    <div className={styles.Layout}>
      <div className={styles.Main}>{current > -1 ? props.children : null}</div>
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

export default (props: PropsWithChildren<{}>) => {
  const history = useHistory();
  const [hasInitToken, setHasInitToken] = useState(false);
  const [isInIgnoreAuthPath] = useIgnoreAuthPath();

  const onAppHistoryRequestChange = usePersistFn((payload: { method: 'push'; path: string; jumpOutside: boolean }) => {
    const { method, path, jumpOutside } = payload;

    if (jumpOutside) {
      history[method]('/jump', {
        payload,
      });
      return;
    }

    history[method](path);
  });

  useEffect(() => {
    event.on('history', onAppHistoryRequestChange);
    return () => {
      event.off('history', onAppHistoryRequestChange);
    };
  }, [onAppHistoryRequestChange]);

  useMount(() => {
    tokenHelper.initToken().then(() => {
      setHasInitToken(true);
    });
  });

  useUnmount(() => {
    Message.hide();
  });

  // TODO:临时修复
  if (history.location.pathname.indexOf('/share') >= 0) {
    return (
      <>
        {hasInitToken ? (
          <UserStore.Provider>
            <OfficialAccountStore.Provider>{props.children}</OfficialAccountStore.Provider>
          </UserStore.Provider>
        ) : null}
      </>
    );
  }

  return (
    <>
      {hasInitToken ? (
        <UserStore.Provider>
          <OfficialAccountStore.Provider>
            {isInIgnoreAuthPath ? props.children : <WaitForInit>{props.children}</WaitForInit>}
          </OfficialAccountStore.Provider>
        </UserStore.Provider>
      ) : null}
    </>
  );
};
