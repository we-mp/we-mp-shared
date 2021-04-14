import { Overlay } from '@cool/cool-ui';
import { useUnmount, createComponentApi, useMount } from 'cool-hooks';
import React, { PropsWithChildren, useState, forwardRef, useImperativeHandle } from 'react';

import { IMediaImageItem } from '../../models/Media';
import { IOfficeAccountItem } from '../../models/OfficialAccount';

// Comps
import LocalView from './LocalView';
import MpListView from './MpListView';

import style from './index.module.scss';

type IType = Wechat.Message.IMessageImageItem['data']['type'];

export interface IImageManagerProps {
  onClose?: () => void;
  officialAccountList: IOfficeAccountItem[];
  onItemTap?: (item: IMediaImageItem, type: IType) => void;
}

const ImageManager = forwardRef<{ close: () => void }, PropsWithChildren<IImageManagerProps>>(
  ({ onClose, officialAccountList, onItemTap }, ref) => {
    const [currentNav, setCurrentNav] = useState<IType>('localhost');
    const [visible, setVisible] = useState(false);

    useImperativeHandle(ref, () => ({
      close: () => {
        onClose?.();
      },
    }));

    useMount(() => {
      setVisible(true);
    });

    useUnmount(() => {
      console.log('卸载');
    });

    return (
      <Overlay
        align="cc cc"
        visible={visible}
        animation={{ in: 'zoomIn', out: 'zoomOut' }}
        onRequestClose={(type) => {
          if (type === 'maskClick') {
            setVisible(false);
          }
        }}
        disableScroll
        hasMask
      >
        <div className={style.ImageManager}>
          <div className={style.Left}>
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
          </div>
          <div className={style.Right}>
            <div style={{ display: currentNav === 'localhost' ? 'block' : 'none' }}>
              <LocalView onItemTap={(payload) => onItemTap?.(payload, 'localhost')} />
            </div>
            <div style={{ display: currentNav === 'official' ? 'block' : 'none' }}>
              <MpListView
                officialAccountList={officialAccountList}
                onItemTap={(payload) => onItemTap?.(payload, 'official')}
              />
            </div>
          </div>
        </div>
      </Overlay>
    );
  },
);

export default ImageManager;

export const ImageManagerApi = createComponentApi(ImageManager);
