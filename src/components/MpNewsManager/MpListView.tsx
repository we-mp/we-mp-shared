import React from 'react';
import { Tab } from '@cool/cool-ui';

import { IOfficeAccountItem } from '../../models/OfficialAccount';

// Comps
import Gallery from './Gallery';
import RightHeader from './RightHeader';

export default ({
  officialAccountList,
  onItemTap,
}: {
  officialAccountList: IOfficeAccountItem[];
  onItemTap?: (item: Wechat.Message.IMessageMpNewsItem) => void;
}) => {
  return (
    <>
      <RightHeader />
      <Tab>
        {officialAccountList.map((item) => (
          <Tab.Item title={item.nickname} key={item.id}>
            <Gallery officialAccountId={item.id} onItemTap={onItemTap} />
          </Tab.Item>
        ))}
      </Tab>
    </>
  );
};
