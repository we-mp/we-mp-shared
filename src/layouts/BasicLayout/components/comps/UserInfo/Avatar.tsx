import React from 'react';
import { Icon } from '@alifd/next';
import UserStore from '@/subtree/shared/src/store/User';

import styles from './Avatar.module.scss';

export default () => {
  const userState = UserStore.useState();
  return (
    <div className={styles.Avatar}>
      <img
        referrerPolicy="no-referrer"
        className={styles.AvatarPic}
        src={userState.userInfo.headImgUrl || 'https://pig-imgs.inairdrop.top/monayCat/static/image/com/avatar_bg.svg'}
      />
      <Icon type="arrow-down" className={styles.AvatarMenuIcon} size={12} />
    </div>
  );
};
