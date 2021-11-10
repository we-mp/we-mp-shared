import { Button, Message } from '@cool/cool-ui';
import React, { ChangeEvent, useState } from 'react';
import catchAndShowError from '../../libs/catchAndShowError';

import style from './index.module.scss';

const B = 1;
const KB = 1024 * B;
const MB = 1024 * KB;

function RightHeader({ onUpload }: { onUpload?: (file: File) => Promise<void> }) {
  const [uploadStatus, setUploadStatus] = useState<'default' | 'uploading'>('default');

  async function uploadPhoto(file: File) {
    const fileSizeMB = file.size / MB;
    if (fileSizeMB > 5) {
      Message.warning({
        title: '暂时只支持上传5MB以内的图片',
        className: 'message-filled',
      });
      return;
    }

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
    <div>
      <Button type="primary" className={style.BtnUpload}>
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
