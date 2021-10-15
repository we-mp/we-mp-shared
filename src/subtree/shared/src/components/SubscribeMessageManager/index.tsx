import { Divider } from '@cool/cool-ui';
import { createComponentApi } from 'cool-hooks';
import { Wechat } from 'wechat-mp-specs/typings/message';
import React, { forwardRef, PropsWithChildren, useImperativeHandle } from 'react';

// Comps
import Gallery from './Gallery';
import Manager from '../Manager';

export enum IPreviewSubscribeMessageType {
  Official = 'official',
  Service = 'service',
}

export interface ISubscribeMessageManagerProps {
  type?: IPreviewSubscribeMessageType;
  onItemTap?: (item: Wechat.Message.IMessageSubscribeItem) => void;
  onClose?: () => void;
}

const SubscribeMessageManager = forwardRef<{ close: () => void }, PropsWithChildren<ISubscribeMessageManagerProps>>(
  ({ type = IPreviewSubscribeMessageType.Official, onItemTap, onClose }, ref) => {
    useImperativeHandle(ref, () => ({
      close: () => {
        onClose?.();
      },
    }));

    return (
      <Manager
        title="模板管理器"
        navList={[{ value: 'subscribe', label: '订阅消息模板' }]}
        currentNav="subscribe"
        listView={
          <div
            style={{
              padding: '0 24px',
              width: 717 + 48,
            }}
          >
            <Divider />
            <Gallery type={type} onItemTap={onItemTap} />
          </div>
        }
      />
    );
  },
);

export default SubscribeMessageManager;

export const ISubscribeMessageManagerApi = createComponentApi(SubscribeMessageManager);
