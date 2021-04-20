import { createComponentApi } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, useImperativeHandle } from 'react';
import { IOfficeAccountItem } from '../../models/OfficialAccount';
import Gallery from './Gallery';
import Manager from '../Manager';
import { Tab } from '@cool/cool-ui';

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
          <div style={{ width: '712px' }}>
            <Tab excessMode="slide">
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
);

export default MpNewsManager;

export const IMpNewsManagerApi = createComponentApi(MpNewsManager);
