import { useHistory } from 'ice';
import { Message } from '@cool/cool-ui';
import { event } from '@ice/stark-data';
import { useUpdateEffect, useMount, useUnmount, usePersistFn } from 'cool-hooks';
import React, { PropsWithChildren, useCallback, useEffect, useState } from 'react';
import useSearchQuery from '@/subtree/shared/src/hooks/useSearchQuery';

import OfficialAccountStore from '../../store/OfficialAccount';

// Libs
import tokenHelper from '@/libs/token';

import styles from './index.module.scss';
import useIgnoreAuthPath from '../../hooks/useIgnoreAuthPath';
import UiConfigProvider from '../UiConfigProvider';
import AuthLayout, { IAuthLayoutProps } from '../AuthLayout';

function Container(props: PropsWithChildren<{}>) {
  const [query] = useSearchQuery({
    id: -1,
  });
  const [current, setCurrent] = useState(-1);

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

export default (
  props: PropsWithChildren<{
    onOfficialChange?: ({ officialId }: { officialId: number }) => void;
    onAuthMutate?: IAuthLayoutProps['onAuthMutate'];
  }>,
) => {
  const history = useHistory();
  const [hasInitToken, setHasInitToken] = useState(false);
  const [isInIgnoreAuthPath] = useIgnoreAuthPath();

  const { onOfficialChange } = props;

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

  useEffect(() => {
    if (!onOfficialChange) return;

    event.on('changeOfficial', onOfficialChange);
    return () => {
      event.off('changeOfficial', onOfficialChange);
    };
  }, [onOfficialChange]);

  useMount(() => {
    tokenHelper.initToken().then(() => {
      setHasInitToken(true);
    });
  });

  useUnmount(() => {
    Message.hide();
  });

  if (!hasInitToken) return null;

  if (isInIgnoreAuthPath) return <UiConfigProvider>{props.children}</UiConfigProvider>;

  return (
    <UiConfigProvider>
      <OfficialAccountStore.Provider>
        <WaitForInit>
          <AuthLayout {...props} />
        </WaitForInit>
      </OfficialAccountStore.Provider>
    </UiConfigProvider>
  );
};
