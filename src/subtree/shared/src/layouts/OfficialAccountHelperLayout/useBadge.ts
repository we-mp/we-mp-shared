import { INavItem } from '@/layouts/BasicLayout/navConfig';
import { usePersistFn } from 'cool-hooks';
import { useEffect, useState } from 'react';
import { event } from '@ice/stark-data';
import services from '@/services';
import catchAndShowError from '../../libs/catchAndShowError';

export default () => {
  const [badgeInit, setBadgeInit] = useState(false);
  const [badgeList, setBadgeList] = useState<number[][]>([]);

  const initBadgeList = usePersistFn((navList: INavItem[]) => {
    setBadgeInit(false);
    const result: number[][] = [];
    navList.forEach((item) => {
      if (!item.child) {
        result.push([]);
        return;
      }
      result.push(item.child.map(() => 0));
    });
    setBadgeList(result);
    setBadgeInit(true);
  });

  const updateFansMessageBadge = usePersistFn(async (officialId: number) => {
    try {
      const { data: result } = await services.fans.getUnreadTotal(officialId);
      event.emit('setNavBadge', 2, 0, result.total);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  const onNavBadgeSet = usePersistFn((index: string, subIndex: string, value: number) => {
    const preList = JSON.parse(JSON.stringify(badgeList)) as number[][];
    preList[index][subIndex] = value;
    setBadgeList(preList);
  });

  useEffect(() => {
    event.on('setNavBadge', onNavBadgeSet);
    event.on('setFansMessageBadge', updateFansMessageBadge);
    return () => {
      event.off('setNavBadge', onNavBadgeSet);
      event.off('setFansMessageBadge', updateFansMessageBadge);
    };
  }, []);

  return {
    badgeInit,
    badgeList,
    initBadgeList,
    updateFansMessageBadge,
  };
};
