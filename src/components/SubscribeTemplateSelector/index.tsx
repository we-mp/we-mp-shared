import { Divider } from '@cool/cool-ui';
import { createComponentApi } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, useImperativeHandle } from 'react';
import { message } from 'we-chat-mp-ui';
import { Wechat } from 'wechat-mp-specs/typings/message';
import Manager from '../Manager';
import { IPreviewSubscribeMessageType } from '../SubscribeMessageManager';
import styles from './index.module.scss';

export interface ISubscribeTemplateSelectorProps {
  currentTemplateId: string;
  list: Wechat.Message.IMessageSubscribeItem[];
  type: IPreviewSubscribeMessageType;
  onItemTap?: (item: Wechat.Message.IMessageSubscribeItem) => void;
  onClose?: () => void;
}

const SubscribeTemplateSelector = forwardRef<{ close: () => void }, PropsWithChildren<ISubscribeTemplateSelectorProps>>(
  ({ currentTemplateId, list, type, onItemTap, onClose }, ref) => {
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
            <div className={styles.Content}>
              <ul className={styles.List}>
                {list.map((item, index) => {
                  return (
                    <li
                      key={index}
                      className={`${styles.Item} ${
                        currentTemplateId === item.data.templateId ? styles.ItemActive : ''
                      }`}
                      onClick={() => onItemTap?.(item)}
                    >
                      <message.Subscribe
                        info={item.data}
                        type={type}
                        className={styles.ItemBox}
                        style={{ margin: '0 0 6px 0' }}
                      />
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        }
      />
    );
  },
);

export default SubscribeTemplateSelector;

export const SubscribeTemplateSelectorApi = createComponentApi(SubscribeTemplateSelector);
