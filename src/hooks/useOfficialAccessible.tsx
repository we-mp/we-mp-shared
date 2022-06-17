import { openExpandOfficialAccessiblePopup } from '../components/ExpandOfficialAccessible';
import { Dialog } from '@alifd/next';
import { useMemoizedFn } from 'cool-hooks';
import React, { useEffect, useMemo } from 'react';
import UserStore from '../store/User';
import { EUserVipStatus } from '../models/User';
import VipUpgrade from '../components/VipUpgrade';

export default ({ officialNum, showOverGuide }: { officialNum: number; showOverGuide?: boolean }) => {
  const userState = UserStore.useState();
  const maxCount = useMemo(() => userState.userInfo.vipInfo.officialNum, [userState.userInfo.vipInfo.officialNum]);

  const preHandler = useMemoizedFn((handler: () => any) => {
    if (userState.userInfo.id !== 3) {
      handler();
      return;
    }

    if (userState.userInfo.vipInfo.status !== EUserVipStatus.VIP) {
      Dialog.show({
        footer: false,
        className: 'p-0 rounded-lg!',
        content: <VipUpgrade userState={userState} />,
      });
      return;
    }

    if (officialNum >= maxCount) {
      Dialog.confirm({
        title: '已达公众号可接入上限',
        content: '',
        okProps: {
          children: '去扩容',
        },
        onOk: () => {
          openExpandOfficialAccessiblePopup({ count: officialNum, maxCount, userState });
        },
      });
      return;
    }
    handler();
  });

  useEffect(() => {
    if (userState.userInfo.id !== 3) return;
    if (!showOverGuide) return;
    if (officialNum > maxCount) {
      Dialog.show({
        title: '扩容提醒',
        content: (
          <div>
            当前公众号数量已超出可接入数量
            <br />
            部分公众号功能已停用，请扩容或解绑超出数量的公众号
          </div>
        ),
        okProps: {
          children: '去扩容',
        },
        onOk: () => {
          openExpandOfficialAccessiblePopup({ count: officialNum, maxCount, userState });
        },
        cancelProps: {
          children: '去解绑',
        },
      });
    }
  }, [officialNum, maxCount, userState, showOverGuide]);

  return {
    count: officialNum,
    maxCount,
    preHandler,
  };
};
