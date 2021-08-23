import { Dialog, Icon, Loading } from '@cool/cool-ui';
import React, { forwardRef, PropsWithChildren, useState } from 'react';
import { createComponentApi, useInterval, useMount, usePersistFn } from 'cool-hooks';

import services from '@/services';
import { ILoginQRCodeResData } from '../../models/login';

// Libs
import tokenHelper from '@/libs/token';
import catchAndShowError from '../../libs/catchAndShowError';

import styles from './index.module.scss';
import { LoginSelectPopApi } from '../LoginSelectPop';

interface IProps {
  onClose?: () => void;
  onSuccess?: () => void;
}

const LoginPopup = ({ onClose, onSuccess }: PropsWithChildren<IProps>) => {
  const [waitTimes, setWaitTimes] = useState(0);
  const [interval, setInterval] = useState<number | null>(null);
  const [QRCodeInfo, setQRCodeInfo] = useState<ILoginQRCodeResData['data']>({
    url: '',
    callback: '',
    key: '',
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

  const selectLoginAccount = usePersistFn(async (code: string, accountId: number) => {
    try {
      const res = await services.login.getAccountToken(code, accountId);
      handleSuccess(res.data.token);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  const checkStatus = usePersistFn(async () => {
    try {
      const res = await services.login.getQRCodeStatus(QRCodeInfo.callback.replace('http://dev.isairdrop.top', ''));
      console.log('checklogin', res);
      // 旧登录模式 拿到token直接结束
      if (res.data.token) {
        stopInterval();
        handleSuccess(res.data.token);
      } else if (res.data.list && res.data.list.length > 0) {
        console.log('checkList', res.data.list, res.data.list.length);
        // 新登录模式 拿到主体账户列表
        // 结束轮询
        stopInterval();

        // 主体账户只有一个 自动跳转
        if (res.data.list.length === 1) {
          selectLoginAccount(QRCodeInfo.key, res.data.list[0].account.id);
          return;
        }

        console.log('账号大于一个');

        // 选择后跳转
        const { close } = LoginSelectPopApi({
          list: res.data.list,
          onSuccess: (item) => {
            selectLoginAccount(QRCodeInfo.key, item.account.id);
            close();
          },
        });
      }
    } catch (err) {
      stopInterval();
      catchAndShowError(err);
    }
  });

  const initQRCode = usePersistFn(async () => {
    try {
      const res = await services.login.getQRCode();
      setQRCodeInfo({
        ...res.data,
        callback: `/api/login/callback?code=${res.data.key}`,
      });
      setInterval(2000);
      setWaitTimes(0);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  useInterval(
    () => {
      if (waitTimes > 60) {
        stopInterval();
        return;
      }

      checkStatus();

      setWaitTimes((prevState) => prevState + 1);
    },
    interval,
    { immediate: true },
  );

  useMount(() => {
    initQRCode();
  });

  return (
    <Dialog
      closeMode={['esc', 'mask']}
      footer={false}
      className="next-dialog-no-padding"
      animation={{ in: 'zoomIn', out: 'zoomOut' }}
      visible
    >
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

const LoginPopupRef = forwardRef<{ close: () => void }, PropsWithChildren<IProps>>((props, ref) => {
  return <LoginPopup {...props} />;
});

export const LoginPopupApi = createComponentApi(LoginPopupRef);

export default LoginPopup;
