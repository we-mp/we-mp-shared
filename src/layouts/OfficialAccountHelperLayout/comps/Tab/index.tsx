import { event } from '@ice/stark-data';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useMount, usePersistFn, useUnmount } from 'cool-hooks';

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
import Search from './comps/Search';

import styles from './index.module.scss';
import GlobalEvents from '@/subtree/shared/src/libs/globalEvents';

const Tab = ({ activeId }: { activeId: number }) => {
  const {
    listScrollRef,
    isReachLeft,
    isReachRight,
    initScrollLeftList,
    handleScroll,
    handleScrollSome,
    handleScrollBack,
    handleScrollNext,
  } = useScroll();
  const { listRef, listWrapperRef, showController, handleShowController } = useController();
  const [officialId, setOfficialId] = useOfficialId();
  const [isTabHover, setTabHover] = useState(false);
  const tabHoverTimer = useRef<{
    inst: number | null;
    limitTime: number;
  }>({
    inst: null,
    limitTime: 2000,
  });

  const [state, setState] = useState<IGroupOfficeAccountList>({
    page: 10,
    pageSize: 10,
    total: 0,
    last: false,
    list: [],
  });

  const searchOfficialList = useMemo(() => {
    const result: Array<{ label: string; value: string }> = [];
    state.list.forEach((item) => {
      item.officialInfoList.forEach((itemItem) => {
        result.push({
          label: itemItem.nickname,
          value: String(itemItem.id),
        });
      });
    });
    return result;
  }, [state.list]);

  const initData = usePersistFn(async () => {
    const res = await services.groupOfficial.getList({ hideEmptyGroup: true });
    setState(res);
  });

  const handleReloadTab = usePersistFn(() => {
    initData();
  });

  const goOfficial = usePersistFn((id: number) => {
    GlobalEvents.invokeChildHistory({ path: `?id=${id}` });
  });

  const clearTabHoverTimer = usePersistFn(() => {
    if (tabHoverTimer.current.inst) {
      clearTimeout(tabHoverTimer.current.inst);
      tabHoverTimer.current.inst = null;
    }
  });

  const handleTabHover = usePersistFn((hover: boolean) => {
    if (hover) {
      clearTabHoverTimer();
      setTabHover(true);
      return;
    }

    tabHoverTimer.current.inst = setTimeout(() => {
      setTabHover(false);
    }, tabHoverTimer.current.limitTime);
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

  // STEP: 初始化每个公众号距左边的距离
  useEffect(() => {
    if (state.list.length <= 0) return;
    initScrollLeftList(state.list.reduce((total, item) => total + item.officialInfoList.length, 0));
  }, [initScrollLeftList, state.list]);

  // STEP: 监听数据看是否要显示控制条
  useEffect(() => {
    handleShowController();
  }, [handleShowController, state]);

  useMount(() => {
    // STEP: 加载数据
    initData();
  });

  useUnmount(() => {
    clearTabHoverTimer();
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
                itemHovering={isTabHover}
                isGroup={item.id === 0 && state.list.length === 1}
                onTabItemTap={(e, id) => {
                  goOfficial(id);
                  handleScrollSome(id);
                }}
                onTabItemHover={handleTabHover}
              />
            ))}
            <div style={{ width: 80, height: '100%' }} />
          </div>
        </div>

        <Search
          style={{ right: showController ? '70px' : '16px' }}
          list={searchOfficialList}
          onItemTap={(value) => {
            goOfficial(Number(value));
            handleScrollSome(Number(value));
          }}
        />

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
