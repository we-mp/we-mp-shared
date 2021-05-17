import { Tab } from '@cool/cool-ui';
import { createComponentApi } from 'cool-hooks';
import { Wechat } from 'wechat-mp-specs/typings/message';
import React, { PropsWithChildren, useState, forwardRef, useImperativeHandle, useRef } from 'react';

import services from '@/services';
import { IMediaImageItem } from '../../models/Media';
import { IOfficeAccountItem } from '../../models/OfficialAccount';

// Libs
import catchAndShowError from '../../libs/catchAndShowError';

// Comps
import Gallery from './Gallery';
import Manager from '../Manager';
import RightHeader from './RightHeader';

type IType = Wechat.Message.IMessageImageItem['data']['type'];

export interface IImageManagerProps {
  onClose?: () => void;
  officialAccountList: IOfficeAccountItem[];
  onItemTap?: (item: IMediaImageItem, type: IType) => void;
}

const navList: Array<{
  value: IType;
  label: string;
}> = [
  {
    value: 'localhost',
    label: '本地素材',
  },
  // {
  //   value: 'official',
  //   label: '公众号素材',
  // },
];

const ImageManager = forwardRef<{ close: () => void }, PropsWithChildren<IImageManagerProps>>(
  ({ onClose, officialAccountList, onItemTap }, ref) => {
    const [currentNav, setCurrentNav] = useState<IType>('localhost');

    const GalleryRef = useRef<{ reloadData: () => void }>({ reloadData: () => {} });

    async function uploadPhoto(file: File) {
      try {
        await services.media.postLocalImage(file);
        await GalleryRef.current?.reloadData();
      } catch (err) {
        catchAndShowError(err);
      }
    }

    useImperativeHandle(ref, () => ({
      close: () => {
        onClose?.();
      },
    }));

    return (
      <Manager
        title="图片管理器"
        navList={navList}
        currentNav={currentNav}
        onNavItemTap={(itemIdx) => setCurrentNav(navList[itemIdx].value)}
        rightHeader={<RightHeader onUpload={uploadPhoto} />}
        listView={
          <div
            style={{
              padding: '0 24px',
            }}
          >
            {currentNav === 'localhost' && (
              <Tab className="next-tabs-pretty next-tabs-theme2" animation={false}>
                <Tab.Item title="所有图片" key="local">
                  <Gallery type="local" ref={GalleryRef} onItemTap={(payload) => onItemTap?.(payload, 'localhost')} />
                </Tab.Item>
              </Tab>
            )}
            {currentNav === 'official' && (
              <Tab className="next-tabs-pretty next-tabs-theme2" animation={false}>
                {officialAccountList.map((item) => (
                  <Tab.Item title={item.nickname} key={item.id}>
                    <Gallery type="mp" mpId={item.id} onItemTap={(payload) => onItemTap?.(payload, 'official')} />
                  </Tab.Item>
                ))}
              </Tab>
            )}
          </div>
        }
      />
    );
  },
);

export default ImageManager;

export const ImageManagerApi = createComponentApi(ImageManager);
