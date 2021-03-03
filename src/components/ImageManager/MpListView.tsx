import React from 'react';
import { Tab } from '@cool/cool-ui';

import { IMediaImageItem } from '../../models/Media';
import { IOfficeAccountItem } from '../../models/OfficialAccount';

// Comps
import Gallery from './Gallery';
import RightHeader from './RightHeader';

export default ({
  officialAccountList,
  onItemTap,
}: {
  officialAccountList: IOfficeAccountItem[];
  onItemTap?: (item: IMediaImageItem) => void;
}) => {
  async function uploadPhoto(file: File) {
    // await services.media.postLocalImage(file);
  }

  return (
    <>
      <RightHeader onUpload={uploadPhoto} />
      <Tab>
        {officialAccountList.map((item) => (
          <Tab.Item title={item.nickname} key={item.id}>
            <Gallery type="mp" mpId={item.id} onItemTap={onItemTap} />
          </Tab.Item>
        ))}
      </Tab>
    </>
  );
};
