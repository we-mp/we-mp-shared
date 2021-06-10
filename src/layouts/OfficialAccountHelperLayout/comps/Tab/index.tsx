import { event } from '@ice/stark-data';
import React, { useEffect, useState } from 'react';
import { useMount, usePersistFn } from 'cool-hooks';

import services from '@/services';
import OfficialHelperLayoutEvent from '../../event';
import { IGroupOfficeAccountList } from '@/subtree/shared/src/models/OfficialAccount';

// Hooks
import useScroll from './hooks/useScroll';
import useController from './hooks/useController';
import useOfficialId from '@/hooks/useAppOfficialId';

// Comps
import Controller from './comps/Controller';
import GroupSection from './comps/GroupSection';

import styles from './index.module.scss';
import GlobalEvents from '@/subtree/shared/src/libs/globalEvents';
import { isInIgnoreAuthPath } from '@/layouts/BasicLayout/navConfig';

const Tab = ({ activeId }: { activeId: number }) => {
  const {
    listScrollRef,
    isReachLeft,
    isReachRight,
    handleScroll,
    handleScrollSome,
    handleScrollBack,
    handleScrollNext,
  } = useScroll();
  const { listRef, listWrapperRef, showController, handleShowController } = useController();
  const [officialId, setOfficialId] = useOfficialId();

  const [state, setState] = useState<IGroupOfficeAccountList>({
    page: 10,
    pageSize: 10,
    total: 0,
    last: false,
    list: [],
  });

  const initData = usePersistFn(async () => {
    if (isInIgnoreAuthPath()) return;

    const res = await services.groupOfficial.getList({ hideEmptyGroup: true });
    setState(res);
  });

  const handleReloadTab = usePersistFn(() => {
    initData();
  });

  const goOfficial = usePersistFn((id: number) => {
    GlobalEvents.invokeChildHistory({ path: `?id=${id}` });
  });

  // STEP: 设置默认公众号id
  useEffect(() => {
    if (officialId !== -1) return;
    if (!state.list[0] || !state.list[0].officialInfoList[0]) return;

    setOfficialId(state.list[0].officialInfoList[0].id);
  }, [officialId, setOfficialId, state.list]);

  // STEP: 初始化event
  useEffect(() => {
    event.on(OfficialHelperLayoutEvent.RELOAD_TAB, handleReloadTab);

    return () => {
      event.off(OfficialHelperLayoutEvent.RELOAD_TAB, handleReloadTab);
    };
  });

  // STEP: 监听数据看是否要显示控制条
  useEffect(() => {
    handleShowController();
  }, [handleShowController, state]);

  useMount(() => {
    // STEP: 加载数据
    initData();
  });

  return (
    <>
      <div
        className={`${styles.TabNavWrapper} ${showController && styles.TabNavWrapperWithController}`}
        ref={listWrapperRef}
      >
        <div className={styles.TabBox} ref={listScrollRef} onScroll={handleScroll}>
          <div className={`${styles.TabNav}`} ref={listRef}>
            {state.list.map((item) => (
              <GroupSection
                key={item.id}
                activeId={activeId}
                item={item}
                isGroup={item.id === 0 && state.list.length === 1}
                onTabItemTap={(e, id) => {
                  goOfficial(id);
                  handleScrollSome(e.clientX);
                }}
              />
            ))}
            <div style={{ width: 80, height: '100%' }} />
          </div>
        </div>

        {showController && (
          <Controller
            isReachLeft={isReachLeft}
            isReachRight={isReachRight}
            onScrollBack={handleScrollBack}
            onScrollNext={handleScrollNext}
          />
        )}
      </div>
    </>
  );
};

export default Tab;
