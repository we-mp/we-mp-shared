import { useImmerState, useMount, useLatest, useScroll, useUpdateEffect, usePersistFn, useUnmount } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, RefObject, useImperativeHandle, useCallback, useState } from 'react';

import services from '@/services';

import style from './Gallery.module.scss';
import catchAndShowError from '../../libs/catchAndShowError';
import { message } from 'we-chat-mp-ui';
import { Icon } from '@cool/cool-ui';

interface IGalleryProps {
  officialAccountId: number;
  onItemTap?: (item: Wechat.Message.IMessageMpNewsItem) => void;
}

const LIST_DEFAULT: IPage<Wechat.Message.IMessageMpNewsItem> = {
  last: false,
  list: [],
  page: 0,
  pageSize: 10,
  total: 0,
};

export default forwardRef(
  (
    { officialAccountId, onItemTap }: PropsWithChildren<IGalleryProps>,
    ref: RefObject<{
      reloadData: () => void;
    }>,
  ) => {
    const [isSync, setIsSync] = useState(false);
    const [state, setState] = useImmerState<IPage<Wechat.Message.IMessageMpNewsItem>>(LIST_DEFAULT);
    const stateRef = useLatest(state);
    const scrollRef = React.useRef(null);
    const { isReachBottom } = useScroll(scrollRef);

    const loadMoreData = useCallback(
      async (page = 0, pageSize = 20) => {
        let res = LIST_DEFAULT;
        try {
          res = await services.media.getMpNewsList(officialAccountId, page, {
            pageSize,
          });
        } catch (err) {
          catchAndShowError(err);
        }

        setState((draft) => {
          if (page === 0) {
            draft.list = [];
          }

          res.list.forEach((item) => {
            draft.list.push(item);
          });

          Object.keys(res).forEach((key) => {
            if (key !== 'list') {
              draft[key] = res[key];
            }
          });

          // @ts-ignore 销毁内存
          res = null;
        });
      },
      [officialAccountId, setState],
    );

    async function reloadData() {
      loadMoreData(0);
    }

    useUpdateEffect(() => {
      if (isReachBottom && !stateRef.current.last) {
        loadMoreData(Number(stateRef.current.page) + 1);
      }
    }, [isReachBottom, loadMoreData, stateRef]);

    useImperativeHandle(ref, () => {
      return {
        reloadData,
      };
    });

    const syncData = usePersistFn(async () => {
      setIsSync(true);
      try {
        await services.media.syncMpNews(Number(officialAccountId));
        loadMoreData(0);
      } catch (err) {
        catchAndShowError(err);
      } finally {
        setIsSync(false);
      }
    });

    useMount(() => {
      loadMoreData(0);
      syncData();
    });

    return (
      <div className={style.Gallery}>
        <div className={style.GalleryScroll} ref={scrollRef}>
          <ul className={style.GalleryList} style={{ columnGap: state.list.length > 2 ? '0px' : 'normal' }}>
            {state.list.map((item) => (
              <li
                key={item.data.mediaId}
                style={{ display: 'inline-block', verticalAlign: 'top', transform: 'scale(0.96)' }}
                onClick={() => {
                  onItemTap && onItemTap(item);
                }}
              >
                <message.MpNews list={item.data.articles} className={style.GalleryItem} />
              </li>
            ))}
          </ul>
        </div>

        <div
          className={style.SyncBtn}
          style={{
            cursor: isSync ? 'not-allowed' : 'pointer',
          }}
          onClick={() => {
            if (isSync) return;
            syncData();
          }}
        >
          <Icon type="loading" size="small" style={{ color: '#fff', display: isSync ? 'block' : 'none' }} />
          <div className={style.SyncBtnText}>同步{isSync ? '中' : ''}</div>
        </div>
      </div>
    );
  },
);
