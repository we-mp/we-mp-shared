import React, { useMemo } from 'react';
import { Button, Dropdown } from '@cool/cool-ui';

import cool from '@/subtree/shared/src/libs/cool';
import UserStore from '@/subtree/shared/src/store/User';
import UserInfoPopup from '../UserInfoPopup';

const UserAvatar = () => {
  const userState = UserStore.useState();

  const userAvatar = useMemo(() => {
    const { accountInfo, headImgUrl } = userState.userInfo;
    return (
      accountInfo.headImgUrl || headImgUrl || 'https://pig-imgs.inairdrop.top/monayCat/static/image/com/avatar_bg.svg'
    );
  }, [userState.userInfo]);

  return (
    <Dropdown
      triggerType="hover"
      trigger={
        <img
          referrerPolicy="no-referrer"
          style={{
            width: 28,
            height: 28,
            borderRadius: 100,
            cursor: 'pointer',
          }}
          src={userAvatar}
        />
      }
      offset={[8, 6]}
      align="tr br"
    >
      <div>
        <UserInfoPopup />
      </div>
    </Dropdown>
  );
};

export default () => {
  const userState = UserStore.useState();

  if (userState.userInfo.id) {
    return <UserAvatar />;
  } else {
    return (
      <Button type="primary" onClick={cool.showLoginPopup}>
        注册登录
      </Button>
    );
  }
};
