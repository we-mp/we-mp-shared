import queryString from 'querystring';
import { event } from '@ice/stark-data';
import { Balloon, Button, Icon } from '@cool/cool-ui';
import { useMount, usePersistFn, useUnmount } from 'cool-hooks';
import React, { useEffect, useRef, useState, MouseEventHandler } from 'react';

import services from '@/services';
import OfficialHelperLayoutEvent from '../../event';
import { NavList } from '@/layouts/BasicLayout/navConfig';
import { IGroupOfficeAccountList, IOfficeAccountItem } from '@/subtree/shared/src/models/OfficialAccount';

import styles from './index.module.scss';
import useDrag from '@/subtree/shared/src/hooks/useDrag';

const Controller = ({
  isReachLeft,
  isReachRight,
  onScrollBack,
  onScrollNext,
}: {
  isReachLeft: boolean;
  isReachRight: boolean;
  onScrollBack: () => void;
  onScrollNext: () => void;
}) => {
  return (
    <div className={styles.TabNavController}>
      <div className={styles.TabNavControllerPlaceholder} />
      <Button
        disabled={isReachLeft}
        style={{ border: 'none', background: 'transparent' }}
        className={styles.TabNavControllerBtn}
        iconSize={14}
        onClick={onScrollBack}
      >
        <Icon type="arrow-left" />
      </Button>
      <Button
        disabled={isReachRight}
        style={{ border: 'none', background: 'transparent' }}
        className={styles.TabNavControllerBtn}
        iconSize={14}
        onClick={onScrollNext}
      >
        <Icon type="arrow-right" />
      </Button>
    </div>
  );
};

const TabArticle = ({
  item,
  activeId,
  onItemTap,
}: {
  item: IOfficeAccountItem;
  activeId: number;
  onItemTap: MouseEventHandler<HTMLDivElement>;
}) => {
  return (
    <Balloon.Tooltip
      align="t"
      delay={800}
      className="next-tooltip-black"
      trigger={
        <div className={`${styles.TabNavItem} ${activeId === item.id && styles.TabNavItemChose}`} onClick={onItemTap}>
          <i
            className={styles.TabNavItemAvatar}
            style={{
              backgroundImage: `url(${item.headImg})`,
            }}
          />
          <span className={styles.TabNavItemNickname}>{item.nickname}</span>
          <i className={styles.TabNavItemSplit} />
        </div>
      }
    >
      {item.nickname}
    </Balloon.Tooltip>
  );
};

function switchQueryId(id: number) {
  event.emit('history', {
    method: 'push',
    path: `?id=${id}`,
  });
}

function getCurrentQueryId() {
  return queryString.parse(location.search.replace('?', '')).id;
}

function setInitialQueryId(id: number, retryTimes = 0) {
  if (retryTimes > 10) return;
  if (!getCurrentQueryId()) {
    setTimeout(
      () => {
        switchQueryId(id);
        setInitialQueryId(id, retryTimes + 1);
      },
      retryTimes === 0 ? 100 : 300,
    );
  }
}

const Tab = ({ activeId }: { activeId: number }) => {
  const { setPosition } = useDrag();
  const [showController, setShowController] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const listWrapperRef = useRef<HTMLDivElement>(null);
  const listScrollRef = useRef<HTMLDivElement>(null);
  const [isReachLeft, setIsReachLeft] = useState(true);
  const [isReachRight, setIsReachRight] = useState(false);
  const [state, setState] = useState<IGroupOfficeAccountList>({
    page: 10,
    pageSize: 10,
    total: 0,
    last: false,
    list: [],
  });

  const initData = usePersistFn(async () => {
    const res = await services.groupOfficial.getList({ hideEmptyGroup: true });
    if (res.list[0]?.officialInfoList[0]?.id) {
      setInitialQueryId(res.list[0]?.officialInfoList[0]?.id);
    }
    setState(setPosition(res));
  });

  const handleReloadTab = usePersistFn(() => {
    initData();
  });

  const handleScroll = usePersistFn((e: React.UIEvent<HTMLElement>) => {
    const { clientWidth, scrollLeft, scrollWidth } = e.currentTarget;

    setIsReachRight(clientWidth + scrollLeft >= scrollWidth);
    setIsReachLeft(scrollLeft === 0);
  });

  const handleScrollNext = usePersistFn(() => {
    if (!listScrollRef.current) return;
    const { clientWidth, scrollLeft, scrollWidth } = listScrollRef.current;

    const diffValue = scrollWidth - clientWidth;
    const left = scrollLeft + (diffValue >= 100 ? 100 : diffValue);

    listScrollRef.current.scroll({
      top: 0,
      left,
      behavior: 'smooth',
    });
  });

  const handleScrollBack = usePersistFn(() => {
    if (!listScrollRef.current) return;

    const { scrollLeft } = listScrollRef.current;
    const left = scrollLeft - (scrollLeft >= 100 ? 100 : scrollLeft);

    listScrollRef.current.scroll({
      top: 0,
      left,
      behavior: 'smooth',
    });
  });

  const handleScrollSome = usePersistFn((clickX: number) => {
    if (!listScrollRef.current) return;
    const { clientWidth, scrollLeft, scrollWidth } = listScrollRef.current;
    let left = 0;

    if (clickX < clientWidth / 2) {
      const diffValue = scrollLeft - (clientWidth / 2 - clickX);
      left = diffValue < 0 ? 0 : diffValue;
    } else {
      const diffValue = scrollLeft + clickX - clientWidth / 2;
      left = diffValue >= scrollWidth ? scrollWidth - clientWidth : diffValue;
    }

    listScrollRef.current.scroll({
      top: 0,
      left,
      behavior: 'smooth',
    });
  });

  // CANDO: 暂时没想到什么好方法
  useEffect(() => {
    if (getCurrentQueryId()) return;

    const pathnameArray: string[] = [];
    NavList.find((item) => item.name === '公众号助手')?.child?.forEach((item) => {
      item.child?.forEach((childItem) => pathnameArray.push(childItem.path));
    });

    if (!pathnameArray.some((item) => location.pathname.indexOf(item) === 0)) return;

    const id = state.list[0]?.officialInfoList[0]?.id;
    if (id) {
      setInitialQueryId(id);
    }
  }, [location.search, state.list]);

  useMount(() => {
    initData();
  });

  useEffect(() => {
    event.on(OfficialHelperLayoutEvent.RELOAD_TAB, handleReloadTab);

    return () => {
      event.off(OfficialHelperLayoutEvent.RELOAD_TAB, handleReloadTab);
    };
  });

  useEffect(() => {
    setShowController((listRef.current?.clientWidth ?? 0) > (listWrapperRef.current?.clientWidth ?? 0));
  }, [state]);

  useUnmount(() => {
    // @ts-ignore ref.Current
    listRef.current = null;
    // @ts-ignore ref.Current
    listWrapperRef.current = null;
  });

  return (
    <>
      <div
        className={`${styles.TabNavWrapper} ${showController && styles.TabNavWrapperWithController}`}
        ref={listWrapperRef}
      >
        <div className={styles.TabBox} ref={listScrollRef} onScroll={handleScroll}>
          <div className={`${styles.TabNav}`} ref={listRef}>
            {state.list.map((item) => {
              return item.officialInfoList.length ? (
                <section
                  key={item.id}
                  className={`${styles.GroupSection} ${
                    item.id === 0 && state.list.length === 1 ? styles.GroupSectionUnGroup : ''
                  }`}
                >
                  <p
                    className={styles.GroupSectionName}
                    onClick={() => {
                      if (activeId === item.officialInfoList[0].id) return;
                      switchQueryId(item.officialInfoList[0].id);
                    }}
                  >
                    {item.name}
                    <Balloon.Tooltip
                      className="next-tooltip-black"
                      trigger={
                        <span
                          className={styles.GroupSectionType}
                          style={{
                            display: item.masterId > 0 ? 'block' : 'none',
                            background: '#ECC043',
                            color: '#FFFFFF',
                            borderColor: '#ECC043',
                          }}
                        >
                          影
                        </span>
                      }
                    >
                      影子组内的所有账号将自动保持同步设置
                    </Balloon.Tooltip>
                  </p>
                  {item.officialInfoList.map((childItem) => (
                    <TabArticle
                      item={childItem}
                      key={childItem.id}
                      activeId={activeId}
                      onItemTap={(e) => {
                        switchQueryId(childItem.id);
                        handleScrollSome(e.clientX);
                      }}
                    />
                  ))}
                </section>
              ) : null;
            })}
            <div style={{ width: 80, height: '100%' }} />
          </div>
        </div>

        <Controller
          isReachLeft={isReachLeft}
          isReachRight={isReachRight}
          onScrollBack={handleScrollBack}
          onScrollNext={handleScrollNext}
        />
      </div>
    </>
  );
};

export default Tab;
