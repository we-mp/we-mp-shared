import { useImmerState, useMount, usePersistFn } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, RefObject, useImperativeHandle } from 'react';

import services from '@/services';

// Libs
import catchAndShowError from '../../libs/catchAndShowError';

import style from './Gallery.module.scss';
import { Loading } from '@cool/cool-ui';
import { IRedPlanItem } from '@/models/Red';
import RedPlanItem from '../RedPlanItem';

interface IGalleryProps {
  onItemTap?: (item: IRedPlanItem) => void;
}

const LIST_DEFAULT: IPage<IRedPlanItem> = {
  last: false,
  list: [],
  page: 0,
  pageSize: 10,
  total: 0,
};

export default forwardRef(
  (
    { onItemTap }: PropsWithChildren<IGalleryProps>,
    ref: RefObject<{
      reloadData: () => void;
    }>,
  ) => {
    const [state, setState] = useImmerState<IPage<IRedPlanItem>>(LIST_DEFAULT);
    const [isLoading, setIsLoading] = useImmerState(false);

    const initData = usePersistFn(async () => {
      setIsLoading(() => true);
      let res = LIST_DEFAULT;
      try {
        res = await services.red.getList(0, { pageSize: 100 });
        setState(() => res);
      } catch (err) {
        catchAndShowError(err);
      } finally {
        setIsLoading(() => false);
      }
    });

    useImperativeHandle(ref, () => {
      return {
        reloadData: initData,
      };
    });

    useMount(() => {
      initData();
    });

    return (
      <Loading
        style={{ display: 'block', height: '100%' }}
        className="next-loading-full next-loading-clickable next-loading-opacity-60"
        visible={isLoading}
      >
        <div className={`${style.Gallery}`}>
          <div className={`${style.GalleryScroll} scroll-bar-pretty`}>
            <ul className={style.GalleryList} style={{ columnGap: state.list.length > 2 ? '0px' : 'normal' }}>
              {state.list.map((item) => (
                <li
                  key={item.id}
                  onClick={() => {
                    onItemTap && onItemTap(item);
                  }}
                >
                  <RedPlanItem info={item} className={style.GalleryItem} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Loading>
    );
  },
);
