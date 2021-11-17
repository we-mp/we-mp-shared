import { createComponentApi } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren } from 'react';

import { Box, Dialog } from '@cool/cool-ui';

interface IQrCodeDownloadProps {
  url: string;
  onClose?: () => void;
}

const QrCodeDownload = ({ url, onClose }: PropsWithChildren<IQrCodeDownloadProps>) => {
  return (
    <Dialog
      title="下载二维码"
      okProps={{
        children: '下载',
      }}
      onOk={() => {
        window.open(
          `https://1079952445790232.cn-shenzhen.fc.aliyuncs.com/2016-08-15/proxy/get_img/download_img/?url=${url}`,
        );
        onClose?.();
      }}
      onCancel={onClose}
      visible
      closeable={false}
    >
      <Box
        style={{
          border: '1px solid #ebeced',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgb(0 0 0 / 3%)',
          margin: '24px',
        }}
        padding={16}
      >
        <img
          src={url}
          referrerPolicy="no-referrer"
          style={{
            width: '200px',
            height: '200px',
          }}
        />
      </Box>
    </Dialog>
  );
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const QrCodeDownloadRef = forwardRef<{ close: () => void }, PropsWithChildren<IQrCodeDownloadProps>>((props, ref) => {
  return <QrCodeDownload {...props} />;
});

export const QrCodeDownloadApi = createComponentApi(QrCodeDownloadRef);

export default QrCodeDownload;
