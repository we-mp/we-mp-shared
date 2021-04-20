import { Tab } from '@cool/cool-ui';
import { createComponentApi } from 'cool-hooks';
import React, { PropsWithChildren, useState, forwardRef, useImperativeHandle, useRef } from 'react';

import { IMediaImageItem } from '../../models/Media';
import { IOfficeAccountItem } from '../../models/OfficialAccount';

import style from './index.module.scss';
import Manager from '../Manager';
import services from '@/services';
import catchAndShowError from '../../libs/catchAndShowError';
import RightHeader from './RightHeader';
import Gallery from './Gallery';

type IType = Wechat.Message.IMessageImageItem['data']['type'];

export interface IImageManagerProps {
  onClose?: () => void;
  officialAccountList: IOfficeAccountItem[];
  onItemTap?: (item: IMediaImageItem, type: IType) => void;
}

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
        leftChildren={
          <nav className={style.Nav}>
            <a
              className={`${style.NavItem} ${currentNav === 'localhost' && style.NavItemActive}`}
              onClick={() => {
                setCurrentNav('localhost');
              }}
            >
              本地素材
            </a>
            <a
              className={`${style.NavItem} ${currentNav === 'official' && style.NavItemActive}`}
              onClick={() => {
                setCurrentNav('official');
              }}
            >
              公众号素材
            </a>
          </nav>
        }
        rightHeaderChildren={<RightHeader onUpload={uploadPhoto} />}
        rightListViewChildren={
          <>
            {currentNav === 'localhost' && (
              <Tab>
                <Tab.Item title="所有图片" key="local">
                  <Gallery type="local" ref={GalleryRef} onItemTap={(payload) => onItemTap?.(payload, 'localhost')} />
                </Tab.Item>
              </Tab>
            )}
            {currentNav === 'official' && (
              <Tab>
                {officialAccountList.map((item) => (
                  <Tab.Item title={item.nickname} key={item.id}>
                    <Gallery type="mp" mpId={item.id} onItemTap={(payload) => onItemTap?.(payload, 'official')} />
                  </Tab.Item>
                ))}
              </Tab>
            )}
          </>
        }
      />
    );
  },
);

export default ImageManager;

export const ImageManagerApi = createComponentApi(ImageManager);
