import { useMemoizedFn, useRequest } from 'ahooks';
import { Timeout } from 'ahooks/lib/useRequest/src/types';
import { useRef, useState, useEffect } from 'react';

export default function useQrcodeScan<T, U, I, K>({
  overtime = 0,
  looptime = 3000,
  getQrcodeManual = false,
  getQrcodeApi,
  checkResultApi,
  successHandler,
  errorHandler,
  overtimeHandler,
}: {
  overtime?: number;
  looptime?: number;
  getQrcodeManual?: boolean;
  getQrcodeApi: (payload: U) => Promise<I>;
  checkResultApi: (payload: K) => Promise<T>;
  successHandler?: (payload: T) => void;
  errorHandler?: (error: Error) => void;
  overtimeHandler?: () => void;
}) {
  const timer = useRef<Timeout | null>(null);
  const [expire, setExpire] = useState(false);

  const { data, mutate, runAsync } = useRequest(getQrcodeApi, {
    manual: getQrcodeManual,
  });
  const { runAsync: loop, cancel: clearLoop } = useRequest(checkResultApi, {
    manual: true,
    pollingInterval: looptime,
    onSuccess: successHandler,
    onError: errorHandler,
  });

  const startOvertime = useMemoizedFn(() => {
    timer.current = setTimeout(() => {
      clearLoop();
      setExpire(true);
      overtimeHandler?.();
    }, overtime);
  });

  const clearOvertime = useMemoizedFn(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  });

  useEffect(() => {
    return () => {
      clearLoop();
      clearOvertime();
    };
  }, []);

  return {
    qrcodeData: data,
    qrcodeExpire: expire,
    mutateQrcode: mutate,
    reloadQrcode: runAsync,
    startLoop: (payload: K) => {
      loop({ ...payload });
      if (overtime) {
        clearOvertime();
        startOvertime();
        setExpire(false);
      }
    },
    stopLoop: clearLoop,
  };
}
