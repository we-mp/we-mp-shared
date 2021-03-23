import queryString from 'querystring';
import { event } from '@ice/stark-data';
import { Balloon, Icon } from '@cool/cool-ui';
import React, { useEffect, useRef, useState } from 'react';
import { useMount, usePersistFn, useUnmount } from 'cool-hooks';

import services from '@/services';
import { NavList } from '@/layouts/BasicLayout/navConfig';
import { IGroupOfficeAccountList, IOfficeAccountItem } from '@/subtree/shared/src/models/OfficialAccount';

import styles from './index.module.scss';

const Controller = ({ onScrollBack, onScrollNext }: { onScrollBack: () => void; onScrollNext: () => void }) => {
  return (
    <div className={styles.TabNavController}>
      <div className={styles.TabNavControllerBtn} onClick={onScrollBack}>
        <Icon type="arrow-left" size={14} />
      </div>
      <div className={styles.TabNavControllerBtn} onClick={onScrollNext}>
        <Icon type="arrow-right" size={14} />
      </div>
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
  onItemTap: () => void;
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

const Tab = ({ pathname, activeId }: { pathname: string; activeId: number }) => {
  const [slideX, setSlideX] = useState(0);
  const [showController, setShowController] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const listWrapperRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<IGroupOfficeAccountList>({
    page: 10,
    pageSize: 10,
    total: 0,
    last: false,
    list: [],
  });

  const initData = usePersistFn(async () => {
    const res = await services.groupOfficial.getList({ hideEmptyGroup: true });
    setInitialQueryId(res.list[0]?.officialInfoList[0]?.id);
    setState(res);
  });

  const handleReloadTab = usePersistFn(() => {
    initData();
  });

  // CANDO: 暂时没想到什么好方法
  useEffect(() => {
    if (!getCurrentQueryId()) {
      const pathnameArray: string[] = [];
      NavList.find((item) => item.name === '公众号助手')?.child?.forEach((item) => {
        item.child?.forEach((childItem) => pathnameArray.push(childItem.path));
      });

      if (!pathnameArray.some((item) => location.pathname.indexOf(item) === 0)) return;

      const id = state.list[0]?.officialInfoList[0]?.id;
      if (id) {
        setInitialQueryId(id);
      }
    }
  }, [location.search]);

  useMount(() => {
    initData();
    event.on('officialAccountHelperLayout/reloadTab', handleReloadTab);
  });

  useUnmount(() => {
    event.off('officialAccountHelperLayout/reloadTab', handleReloadTab);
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
    <div
      className={`${styles.TabNavWrapper} ${showController && styles.TabNavWrapperWithController}`}
      ref={listWrapperRef}
    >
      <div
        className={`${styles.TabNav}`}
        style={{
          transform: `translate3d(${slideX}px,0,0)`,
        }}
        ref={listRef}
      >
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
                  onItemTap={() => {
                    switchQueryId(childItem.id);
                  }}
                />
              ))}
            </section>
          ) : null;
        })}
      </div>
      <Controller
        onScrollBack={() => {
          setSlideX((prevState) => {
            if (prevState >= -100) return 0;
            return prevState + 100;
          });
        }}
        onScrollNext={() => {
          setSlideX((prevState) => {
            if (prevState + listRef.current!.clientWidth < listWrapperRef.current!.clientWidth) {
              return listWrapperRef.current!.clientWidth - listRef.current!.clientWidth;
            }
            return prevState - 100;
          });
        }}
      />
    </div>
  );
};

export default Tab;
