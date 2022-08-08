import { useImmerState, useMount, useLatest, useScroll, useUpdateEffect, usePersistFn } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, RefObject, useImperativeHandle, useCallback } from 'react';

import services from '@/services';
import { IMediaImageItem, IMediaImageResData } from '../../models/Media';

import style from './Gallery.module.scss';
import catchAndShowError from '../../libs/catchAndShowError';
import { Icon } from '@alifd/next';
import { NameEditPopApi } from './NameEdit';
import { Dialog } from '@cool/cool-ui';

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

    const showEditNamePop = usePersistFn((editId: number, editName: string) => {
      NameEditPopApi({
        id: editId,
        name: editName,
        onSuccess: (payload) => {
          setState((draft) => {
            const templateList = JSON.parse(JSON.stringify(draft.list)) as IMediaImageItem[];
            const findIndex = templateList.findIndex((item) => item.id === editId);

            if (findIndex < 0) return draft;
            templateList[findIndex].oldName = payload;
            return {
              ...draft,
              list: templateList,
            };
          });
        },
      });
    });

    const deleteImage = useCallback(async (itemId: number, itemIdx: number) => {
      try {
        await services.media.deleteLocalImage(itemId);

        setState((pre) => {
          const next = [...pre.list];
          next.splice(itemIdx, 1);
          return {
            ...pre,
            list: next,
          };
        });
      } catch (err) {
        catchAndShowError(err);
      }
    }, []);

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
          {state.list.map((item, itemIdx) => (
            <li key={item.id} className={style.GalleryItem}>
              <div className={style.GalleryItemImageWrapper}>
                <i
                  className={style.GalleryItemImage}
                  style={{
                    backgroundImage: `url(${item.url})`,
                  }}
                  onClick={() => {
                    onItemTap?.(item);
                  }}
                />
                <div className={style.GalleryItemImageAction}>
                  <div className={style.GalleryItemImageActionItem} style={{ borderRight: '1px solid #fff' }}>
                    <Icon
                      size={14}
                      type="edit-pen"
                      style={{ color: '#fff', cursor: 'pointer' }}
                      onClick={() => {
                        showEditNamePop(item.id, item.oldName);
                      }}
                    />
                  </div>
                  <div className={style.GalleryItemImageActionItem}>
                    <Icon
                      size={14}
                      type="ashbin"
                      style={{ color: '#fff', cursor: 'pointer' }}
                      onClick={() => {
                        Dialog.confirm({
                          closeable: false,
                          title: '是否删除该图片',
                          onOk: () => {
                            deleteImage(item.id, itemIdx);
                          },
                        });
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className={style.GalleryItemFooter}>
                <span className={style.GalleryItemName} title={item.oldName}>
                  {item.oldName ? item.oldName : item.name}
                </span>
                <Icon
                  type="edit-pen"
                  size={12}
                  className={style.GalleryItemNameEditIcon}
                  onClick={() => {
                    showEditNamePop(item.id, item.oldName);
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  },
);
