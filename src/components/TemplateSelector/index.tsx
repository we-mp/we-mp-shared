import Manager from '@/subtree/shared/src/components/Manager';
import { Divider } from '@cool/cool-ui';
import { createComponentApi } from 'cool-hooks';
import { forwardRef, PropsWithChildren, useImperativeHandle } from 'react';
import { message } from 'we-chat-mp-ui';
import { Wechat } from 'wechat-mp-specs/typings/message';
import styles from './index.module.scss';

export interface ITemplateSelectorProps {
  currentTemplateId: string;
  list: Wechat.Message.IMessageTemplateItem[];
  onItemTap?: (item: Wechat.Message.IMessageTemplateItem) => void;
  onClose?: () => void;
}

const TemplateSelector = forwardRef<{ close: () => void }, PropsWithChildren<ITemplateSelectorProps>>(
  ({ currentTemplateId, list, onItemTap, onClose }, ref) => {
    useImperativeHandle(ref, () => ({
      close: () => {
        onClose?.();
      },
    }));

    return (
      <Manager
        title="模板管理器"
        navList={[{ value: 'template', label: '模板消息模板' }]}
        currentNav="template"
        listView={
          <div
            style={{
              padding: '0 24px',
              width: 717 + 48,
            }}
          >
            <Divider />
            <div className={styles.Content}>
              {list.length > 0 ? (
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
                        <message.Template info={item.data} className={styles.ItemBox} style={{ margin: '0 0 6px 0' }} />
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div>暂无模板信息</div>
              )}
            </div>
          </div>
        }
      />
    );
  },
);

export default TemplateSelector;

export const TemplateSelectorApi = createComponentApi(TemplateSelector);
