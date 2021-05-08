import React, { MouseEvent } from 'react';

import { IGroupOfficeAccountItem } from '@/subtree/shared/src/models/OfficialAccount';

// Comps
import TabArticle from '../TabArticle';
import GroupSectionType from '../GroupSectionType';

import styles from './index.module.scss';

export default ({
  item,
  activeId,
  isGroup,
  onTabItemTap,
}: {
  item: IGroupOfficeAccountItem;
  activeId: number;
  isGroup: boolean;
  onTabItemTap: (e: MouseEvent, id: number) => void;
}) => {
  return (
    <section className={`${styles.GroupSection} ${isGroup ? styles.GroupSectionUnGroup : ''}`}>
      <p
        className={styles.GroupSectionName}
        onClick={(e) => {
          if (activeId === item.officialInfoList[0].id) return;
          onTabItemTap(e, item.officialInfoList[0].id);
        }}
      >
        {item.name}
        <GroupSectionType isLinkGroup={item.masterId > 0} />
      </p>
      {item.officialInfoList.map((childItem) => (
        <TabArticle
          item={childItem}
          key={childItem.id}
          activeId={activeId}
          onItemTap={(e) => {
            onTabItemTap(e, childItem.id);
          }}
        />
      ))}
    </section>
  );
};
