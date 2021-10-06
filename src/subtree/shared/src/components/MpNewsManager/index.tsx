import { Tab } from '@cool/cool-ui';
import { createComponentApi } from 'cool-hooks';
import { Wechat } from 'wechat-mp-specs/typings/message';
import React, { forwardRef, PropsWithChildren, useImperativeHandle } from 'react';

import { IOfficeAccountItem } from '../../models/OfficialAccount';

// Comps
import Gallery from './Gallery';
import Manager from '../Manager';

export interface IMpNewsManagerProps {
  officialAccountList: IOfficeAccountItem[];
  onItemTap?: (item: Wechat.Message.IMessageMpNewsItem) => void;
  onClose?: () => void;
}

const MpNewsManager = forwardRef<{ close: () => void }, PropsWithChildren<IMpNewsManagerProps>>(
  ({ officialAccountList, onItemTap, onClose }, ref) => {
    useImperativeHandle(ref, () => ({
      close: () => {
        onClose?.();
      },
    }));

    return (
      <Manager
        title="图文管理器"
        navList={[{ value: 'mpNews', label: '公众号素材' }]}
        currentNav="mpNews"
        listView={
          <div
            style={{
              padding: '0 24px',
              width: 717 + 48,
            }}
          >
            <Tab className="next-tabs-pretty next-tabs-theme2" animation={false} excessMode="slide">
              {officialAccountList.map((item) => (
                <Tab.Item title={item.nickname} key={item.id}>
                  <Gallery officialAccountId={item.id} onItemTap={onItemTap} />
                </Tab.Item>
              ))}
            </Tab>
          </div>
        }
      />
    );
  },
  // eslint-disable-next-line function-paren-newline
);

export default MpNewsManager;

export const IMpNewsManagerApi = createComponentApi(MpNewsManager);
