import { Dialog, Icon, Loading } from '@cool/cool-ui';
import { forwardRef, PropsWithChildren, useState } from 'react';
import { createComponentApi, useInterval, useMount, usePersistFn } from 'cool-hooks';
import queryString from 'query-string';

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

const QrCodeRender = ({ onSuccess }: { onSuccess?: () => void }) => {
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
      const res = await services.login.getQRCodeStatus(QRCodeInfo.callback);
      // 旧登录模式 拿到token直接结束
      if (res.data.token) {
        stopInterval();
        handleSuccess(res.data.token);
      } else if (res.data.list && res.data.list.length > 0) {
        // 新登录模式 拿到主体账户列表
        // 结束轮询
        stopInterval();

        // 主体账户只有一个 自动跳转
        if (res.data.list.length === 1) {
          selectLoginAccount(QRCodeInfo.key, res.data.list[0].account.id);
          return;
        }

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
    <div className="flex items-center justify-center flex-col">
      <b className="text-gray-900 text-xl text-center block">微信扫码一键登录</b>
      <div className="text-gray-500 text-opacity-80! text-center mt-1">未注册的微信号将自动创建西皮士账号</div>
      <Loading style={{ display: 'block' }} visible={false}>
        <div className={`${styles.QRCode} overflow-hidden rounded-xl`}>
          <img className={`${styles.QRCodePic} w-44 h-44`} src={QRCodeInfo?.url} />
        </div>
      </Loading>
    </div>
  );
};

function generateWechatAuthLink({
  appId,
  scope = 'snsapi_base',
}: // componentAppid,
{
  appId: string;
  scope?: 'snsapi_userinfo' | 'snsapi_base' | 'snsapi_login';
  //   componentAppid?: string;
}) {
  return `https://open.weixin.qq.com/connect/qrconnect?${queryString.stringify({
    appid: appId,
    scope,
    redirect_uri: queryString.exclude(location.href, ['code', 'state']),
    response_type: 'code',
    state: '',
    // ...(componentAppid ? { component_appid: componentAppid } : {}),
  })}#wechat_redirect`;
}

const LoginPopup = ({ onClose, onSuccess }: PropsWithChildren<IProps>) => {
  const [mode, setMode] = useState('qrCode');

  return (
    <Dialog
      closeMode={['esc', 'mask']}
      footer={false}
      className="next-dialog-no-padding overflow-visible!"
      animation={{ in: 'zoomIn', out: 'zoomOut' }}
      visible
    >
      <div className={`${styles.Popup} md:flex justify-between`}>
        <button className={`${styles.BtnClose} -right-9 -top-9 text-white `} onClick={onClose}>
          <Icon size={12} type="close" />
        </button>
        <aside className={`${styles.Aside} md:rounded-l-md overflow-hidden md:h-full h-14 w-full md:w-60! `}>
          <i className={`${styles.Pic} rounded-t-lg  md:rounded-none!`} />
        </aside>
        <div
          className={`${styles.Left} md:rounded-none rounded-t-md -mt-1 md:mt-0 relative z-10 bg-white md:rounded-br-md md:rounded-tr-md rounded-b-md overflow-hidden`}
        >
          <div className="flex-grow  md:pt-6 flex items-center justify-center flex-col">
            {mode === 'qrCode' && (
              <QrCodeRender
                onSuccess={() => {
                  onClose?.();
                  onSuccess?.();
                }}
              />
            )}

            {mode === 'wechat' && (
              <div className=" pt-24 py-20 px-6">
                <b className="text-gray-900 text-xl text-center block">微信一键登录</b>
                <div className="text-gray-500 text-opacity-80! text-center mt-1">
                  未注册的微信号将自动创建西皮士账号
                </div>
                <div
                  className="mt-6 text-sm px-2 py-2.5 rounded-lg w-full text-center bg-green-500 font-bold text-white"
                  onClick={() => {
                    const url = generateWechatAuthLink({
                      appId: 'wx53fdd06dd718e04c',
                      scope: 'snsapi_login',
                    });
                    console.log(url);
                  }}
                >
                  微信登录
                </div>
              </div>
            )}

            <div className="px-6 hidden">
              {mode === 'wechat' && (
                <div
                  className="text-indigo-500 text-center"
                  onClick={() => {
                    setMode('qrCode');
                  }}
                >
                  扫码登录
                </div>
              )}
              {mode === 'qrCode' && (
                <div
                  // className="border border-gray-200 text-sm px-2 py-2 rounded-lg w-full text-center"
                  className="text-indigo-500 text-center"
                  onClick={() => {
                    setMode('wechat');
                  }}
                >
                  微信登录
                </div>
              )}
            </div>
          </div>

          <footer className={`${styles.Footer} py-2 px-4 text-gray-400 `}>
            登录即表示您已同意<a className={styles.FooterLink}>《服务条款》</a>
          </footer>
        </div>
      </div>
    </Dialog>
  );
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const LoginPopupRef = forwardRef<{ close: () => void }, PropsWithChildren<IProps>>((props, ref) => {
  return <LoginPopup {...props} />;
});

export const LoginPopupApi = createComponentApi(LoginPopupRef);

export default LoginPopup;
