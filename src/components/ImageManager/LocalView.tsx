import { Message, Tab } from '@cool/cool-ui';
import React, { forwardRef, PropsWithChildren, useRef } from 'react';

import services from '@/services';
import { IMediaImageItem } from '../../models/Media';

// Comps
import Gallery from './Gallery';
import RightHeader from './RightHeader';

export default forwardRef<{ close: () => void }, PropsWithChildren<{ onItemTap?: (item: IMediaImageItem) => void }>>(
  ({ onItemTap }) => {
    const GalleryRef = useRef<{ reloadData: () => void }>({ reloadData: () => {} });

    async function uploadPhoto(file: File) {
      try {
        await services.media.postLocalImage(file);
        await GalleryRef.current?.reloadData();
      } catch (err) {
        Message.warning({
          title: err.response.data.message,
          className: 'message-filled',
        });
      }
    }

    return (
      <>
        <RightHeader onUpload={uploadPhoto} />
        <Tab>
          <Tab.Item title="所有图片" key="local">
            <Gallery type="local" ref={GalleryRef} onItemTap={onItemTap} />
          </Tab.Item>
        </Tab>
      </>
    );
  },
);
