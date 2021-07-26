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
  itemHovering,
  onTabItemTap,
  onTabItemHover,
}: {
  item: IGroupOfficeAccountItem;
  activeId: number;
  isGroup: boolean;
  itemHovering: boolean;
  onTabItemTap: (e: MouseEvent, id: number) => void;
  onTabItemHover: (hover: boolean) => void;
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
          isHovering={itemHovering}
          onItemTap={(e) => {
            onTabItemTap(e, childItem.id);
          }}
          onItemHover={onTabItemHover}
        />
      ))}
    </section>
  );
};
