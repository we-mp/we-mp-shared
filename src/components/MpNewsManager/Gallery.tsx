import { message } from 'we-chat-mp-ui';

import { Wechat } from 'wechat-mp-specs/typings/message';
import { useImmerState, useMount, useLatest, useScroll, useUpdateEffect } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, RefObject, useImperativeHandle, useCallback } from 'react';

import services from '@/services';

// Libs
import catchAndShowError from '../../libs/catchAndShowError';

import style from './Gallery.module.scss';
import { Loading } from '@cool/cool-ui';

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
    const [state, setState] = useImmerState<IPage<Wechat.Message.IMessageMpNewsItem>>(LIST_DEFAULT);
    const [isLoading, setIsLoading] = useImmerState(false);
    const stateRef = useLatest(state);
    const scrollRef = React.useRef(null);
    const { isReachBottom } = useScroll(scrollRef);

    const loadMoreData = useCallback(
      async (page = 0, pageSize = 20) => {
        let res = LIST_DEFAULT;
        setIsLoading(() => true);
        try {
          res = await services.media.getMpNewsList(officialAccountId, page, {
            pageSize,
          });
        } catch (err) {
          catchAndShowError(err);
        } finally {
          setIsLoading(() => false);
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
      [officialAccountId, setIsLoading, setState],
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

    useMount(() => {
      loadMoreData(0);
    });

    return (
      <Loading
        style={{ display: 'block', height: '100%' }}
        className="next-loading-full next-loading-clickable next-loading-opacity-60"
        visible={isLoading}
      >
        <div className={`${style.Gallery}`}>
          <div className={`${style.GalleryScroll} scroll-bar-pretty`} ref={scrollRef}>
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
        </div>
      </Loading>
    );
  },
);
