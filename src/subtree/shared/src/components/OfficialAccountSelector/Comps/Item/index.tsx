import React, { useMemo } from 'react';
import { Icon, Balloon } from '@cool/cool-ui';

import { IOfficeAccountItem } from '@/subtree/shared/src/models/OfficialAccount';

import styles from './index.module.scss';

export default ({
  item,
  isChose,
  disableLinkChildChoose,
  onClick,
}: {
  item: IOfficeAccountItem;
  isChose: boolean;
  disableLinkChildChoose?: boolean;
  onClick: () => void;
}) => {
  const isDisableLinkChildChoose = useMemo(() => disableLinkChildChoose && item.haveRelation && !item.isMaster, [
    disableLinkChildChoose,
    item.haveRelation,
    item.isMaster,
  ]);

  return (
    <li
      className={`${styles.Item} ${isChose && styles.ItemChose} ${isDisableLinkChildChoose && styles.ItemDisable}`}
      onClick={() => {
        if (isDisableLinkChildChoose) return;
        onClick();
      }}
    >
      <i className={styles.ItemRadio}>
        <Icon type="select" className={styles.ItemRadioIcon} />
      </i>
      <i
        className={styles.ItemAvatar}
        style={{
          backgroundImage: `url(${item.headImg})`,
        }}
      />
      <b className={styles.ItemName}>{item.nickname}</b>
      {item.isMaster && (
        <span
          className={styles.GroupArticleTagItem}
          style={{
            flexShrink: 0,
            color: '#C6A138',
            backgroundColor: '#FFFAEA',
          }}
        >
          主号
        </span>
      )}

      <Balloon.Tooltip
        style={{
          display: isDisableLinkChildChoose ? 'block' : 'none',
        }}
        className="next-tooltip-black"
        trigger={<span className={styles.ItemTooltip} />}
      >
        影子组必须保存相同的选择状态，请通过主号选择
      </Balloon.Tooltip>
    </li>
  );
};
