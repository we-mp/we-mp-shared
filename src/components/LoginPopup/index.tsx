import tokenHelper from '@/libs/token';
import services from '@/services';
import { Dialog, Icon, Loading } from '@cool/cool-ui';
import { useInterval, useMount, usePersistFn } from 'cool-hooks';
import React, { PropsWithChildren, useMemo, useState } from 'react';
import catchAndShowError from '../../libs/catchAndShowError';
import { ILoginQRCodeResData } from '../../models/login';

import styles from './index.module.scss';

export default ({ onClose, onSuccess }: PropsWithChildren<{ onClose?: () => void; onSuccess?: () => void }>) => {
  const [waitTimes, setWaitTimes] = useState(0);
  const [interval, setInterval] = useState<number | null>(null);
  const [QRCodeInfo, setQRCodeInfo] = useState<ILoginQRCodeResData['data']>({
    url: '',
    callback: '',
  });

  const handleSuccess = usePersistFn((token: string) => {
    // STEP: 储存在本地
    tokenHelper.saveToken(token);

    onClose?.();
    onSuccess?.();
  });

  const stopInterval = usePersistFn(() => {
    setInterval(null);
    setWaitTimes(0);
  });

  const checkStatus = usePersistFn(async () => {
    try {
      const res = await services.login.getQRCodeStatus(QRCodeInfo.callback.replace('http://dev.isairdrop.top', ''));
      if (res.data.token) {
        stopInterval();
        handleSuccess(res.data.token);
      }
    } catch (err) {
      stopInterval();
      catchAndShowError(err);
    }
  });

  const initQRCode = usePersistFn(async () => {
    try {
      const res = await services.login.getQRCode();
      setQRCodeInfo(res.data);
      setInterval(2000);
      setWaitTimes(0);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  useInterval(
    () => {
      if (waitTimes > 60) {
        // console.log('ok');
        // handleSuccess();
        stopInterval();
        return;
      }

      checkStatus();

      console.log('countdown');
      setWaitTimes((prevState) => prevState + 1);
    },
    interval,
    { immediate: true },
  );

  useMount(() => {
    initQRCode();
  });

  return (
    <Dialog closeMode={['esc', 'mask']} footer={false} className="next-dialog-no-padding" visible>
      <div className={styles.Popup}>
        <button className={styles.BtnClose} onClick={onClose}>
          <Icon size={14} type="close" />
        </button>
        <aside className={styles.Aside}>
          <i className={styles.Pic} />
        </aside>
        <div className={styles.Left}>
          <div className={styles.Container}>
            <div className="pt5n" />
            <b className={styles.Title}>微信扫码登录注册</b>
            <Loading style={{ display: 'block' }} visible={false}>
              <div className={styles.QRCode}>
                <i
                  className={styles.QRCodePic}
                  style={{
                    backgroundImage: `url(${QRCodeInfo?.url})`,
                  }}
                />
              </div>
            </Loading>
          </div>

          <footer className={styles.Footer}>
            登录即表示您已同意<a className={styles.FooterLink}>《服务条款》</a>
          </footer>
        </div>
      </div>
    </Dialog>
  );
};
