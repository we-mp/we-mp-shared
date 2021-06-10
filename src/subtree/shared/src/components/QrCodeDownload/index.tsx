import { createComponentApi } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren } from 'react';

// Comps
import FormDialog from '@/subtree/shared/src/components/FormDialog';

import styles from './index.module.scss';

interface IQrCodeDownloadProps {
  url: string;
  onClose?: () => void;
}

const QrCodeDownload = ({ url, onClose }: PropsWithChildren<IQrCodeDownloadProps>) => {
  return (
    <FormDialog
      title="下载二维码"
      okProps={{
        children: '下载',
        onClick: () => {
          window.open(
            `https://1079952445790232.cn-shenzhen.fc.aliyuncs.com/2016-08-15/proxy/get_img/download_img/?url=${url}`,
          );
          onClose?.();
        },
      }}
      cancelProps={{
        onClick: onClose,
      }}
    >
      <div className={styles.Container}>
        <img src={url} className={styles.Image} referrerPolicy="no-referrer" />
      </div>
    </FormDialog>
  );
};

const QrCodeDownloadRef = forwardRef<{ close: () => void }, PropsWithChildren<IQrCodeDownloadProps>>((props, ref) => {
  return <QrCodeDownload {...props} />;
});

export const QrCodeDownloadApi = createComponentApi(QrCodeDownloadRef);

export default QrCodeDownload;
