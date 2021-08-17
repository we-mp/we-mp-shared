import React, { useMemo } from 'react';
import { Icon } from '@alifd/next';
import UserStore from '@/subtree/shared/src/store/User';

import styles from './Avatar.module.scss';

export default () => {
  const userState = UserStore.useState();

  const userAvatar = useMemo(() => {
    let avatar = 'https://pig-imgs.inairdrop.top/monayCat/static/image/com/avatar_bg.svg';

    if (userState.userInfo.accountInfo) {
      avatar = userState.userInfo.accountInfo.headImgUrl;
    } else if (userState.userInfo.headImgUrl) {
      avatar = userState.userInfo.headImgUrl;
    }

    return avatar;
  }, [userState.userInfo.accountInfo, userState.userInfo.headImgUrl]);

  return (
    <div className={styles.Avatar}>
      <img referrerPolicy="no-referrer" className={styles.AvatarPic} src={userAvatar} />
      <Icon type="arrow-down" className={styles.AvatarMenuIcon} size={12} />
    </div>
  );
};
