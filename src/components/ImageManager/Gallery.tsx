import { useImmerState, useMount, useLatest, useScroll, useUpdateEffect } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, RefObject, useImperativeHandle, useCallback } from 'react';

import services from '@/services';
import { IMediaImageItem, IMediaImageResData } from '../../models/Media';

import style from './Gallery.module.scss';
import catchAndShowError from '../../libs/catchAndShowError';

interface IGalleryProps {
  type: 'local' | 'mp';
  mpId?: number;
  onItemTap?: (item: IMediaImageItem) => void;
}

const LIST_DEFAULt: IMediaImageResData = {
  last: false,
  list: [],
  page: 0,
  pageSize: 10,
  total: 0,
};

export default forwardRef(
  (
    { type, mpId, onItemTap }: PropsWithChildren<IGalleryProps>,
    ref: RefObject<{
      reloadData: () => void;
    }>,
  ) => {
    const [state, setState] = useImmerState<IMediaImageResData>(LIST_DEFAULt);
    const stateRef = useLatest(state);
    const scrollRef = React.useRef(null);
    const { isReachBottom } = useScroll(scrollRef);

    const loadMoreData = useCallback(
      async (page = 0, pageSize = 20) => {
        let res = LIST_DEFAULt;
        if (type === 'mp') {
          if (mpId) {
            try {
              res = (
                await services.media.getOfficialImageList(mpId, page, {
                  pageSize,
                })
              ).data;
            } catch (err) {
              catchAndShowError(err);
            }
          }
        } else {
          try {
            res = (
              await services.media.getLocalImageList(page, {
                pageSize,
              })
            ).data;
          } catch (err) {
            catchAndShowError(err);
          }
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
      [mpId, setState, type],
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
      <div className={`${style.Gallery} scroll-bar-pretty`} ref={scrollRef}>
        <ul className={style.GalleryList}>
          {state.list.map((item) => (
            <li key={item.id} className={style.GalleryItem}>
              <i
                className={style.GalleryItemImage}
                style={{
                  backgroundImage: `url(${item.url})`,
                }}
                onClick={() => {
                  onItemTap?.(item);
                }}
              />
              <span className={style.GalleryItemName} title={item.name}>
                {item.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  },
);
