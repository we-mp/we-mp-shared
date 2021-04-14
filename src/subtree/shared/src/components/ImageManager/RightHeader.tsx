import { Button, Message } from '@cool/cool-ui';
import React, { ChangeEvent, useState } from 'react';
import catchAndShowError from '../../libs/catchAndShowError';

import style from './index.module.scss';

function RightHeader({ onUpload }: { onUpload?: (file: File) => Promise<void> }) {
  const [uploadStatus, setUploadStatus] = useState<'default' | 'uploading'>('default');

  async function uploadPhoto(file: File) {
    setUploadStatus('uploading');

    try {
      await onUpload?.(file);
      Message.success({
        title: '上传成功',
        className: 'message-filled',
      });
    } catch (err) {
      catchAndShowError(err);
    } finally {
      setUploadStatus('default');
    }
  }

  return (
    <div className={style.RightHeader}>
      <b className={style.RightTitle}>图片管理器</b>

      <Button size="large" type="primary" className={style.BtnUpload}>
        <input
          type="file"
          className={style.BtnUploadInput}
          style={{ display: uploadStatus === 'uploading' ? 'none' : 'block' }}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            if (!e.target.files?.length) return;

            uploadPhoto(e.target.files[0]);
            // eslint-disable-next-line no-param-reassign
            e.target.value = '';
          }}
        />
        {uploadStatus === 'default' ? '上传图片' : '上传中'}
      </Button>
    </div>
  );
}

export default RightHeader;
