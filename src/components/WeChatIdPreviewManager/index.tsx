import { Select } from '@cool/cool-ui/lib/form';
import { createComponentApi } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, useState, useImperativeHandle } from 'react';
import FormDialog from '../FormDialog';

import styles from './index.module.scss';

interface IWechatIdPreviewManagerProps {
  OpenIdDataSource?: Array<{ label: string; value: string }>;
  onSubmit?: (openId: string) => void;
  onCancel?: () => void;
  onClose?: () => void;
}

const WeChatIdPreviewManager = forwardRef<{ close: () => void }, PropsWithChildren<IWechatIdPreviewManagerProps>>(
  (
    {
      OpenIdDataSource = [
        {
          label: '陈式坚',
          value: 'ospqEwQag41-WUhfTNtIfsihcx4o',
        },
        {
          label: '吴毅超',
          value: 'ospqEwd97EHcXOCOWSD12Rvtol_s',
        },
      ],
      onSubmit,
      onCancel,
      onClose,
    },
    ref,
  ) => {
    const [openId, setOpenId] = useState('');

    useImperativeHandle(ref, () => ({
      close: () => {
        onClose?.();
      },
    }));

    return (
      <FormDialog
        title="预览"
        okProps={{
          children: '发送',
          onClick: () => {
            onSubmit?.(openId);
          },
        }}
        cancelProps={{
          onClick: onCancel,
        }}
      >
        <div className={styles.Container}>
          <b className={styles.Title}>用户OpenId</b>
          <Select.AutoComplete
            placeholder="输入用户的OpenId"
            size="large"
            style={{ width: '100%' }}
            className="mt2n mb2n"
            dataSource={OpenIdDataSource}
            autoFocus
            onChange={(e) => {
              setOpenId(e);
            }}
          />
        </div>
      </FormDialog>
    );
  },
);

export default WeChatIdPreviewManager;

export const IWeChatIdPreviewApi = createComponentApi(WeChatIdPreviewManager);
