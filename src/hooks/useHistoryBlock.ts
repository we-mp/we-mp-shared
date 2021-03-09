import { useHistory } from 'ice';
import { useEffect } from 'react';
import { Dialog } from '@cool/cool-ui';

export default function useHistoryBlock(needBlock: boolean) {
  const history = useHistory();

  useEffect(() => {
    function next(pathname: string, action: string) {
      if (action === 'PUSH') {
        history.push(pathname);
      } else if (action === 'POP') {
        history.goBack();
      } else if (action === 'REPLACE') {
        history.replace(pathname);
      }
    }
    const unblock = history.block((nextHistory, action) => {
      const { pathname } = nextHistory;

      if (!needBlock) {
        unblock();
        next(pathname, action);
        return;
      }

      Dialog.confirm({
        title: '提示',
        content: '修改尚未保存，是否放弃修改？',
        onOk: () => {
          unblock();
          next(pathname, action);
        },
      });
      return false;
    });

    return () => {
      unblock();
    };
  }, [history, needBlock]);
}
