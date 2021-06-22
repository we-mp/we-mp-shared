import { Wechat } from 'wechat-mp-specs/typings/message';
import { useImmerState, useMount, usePersistFn } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, RefObject, useImperativeHandle } from 'react';

import services from '@/services';

// Libs
import catchAndShowError from '../../libs/catchAndShowError';

import style from './Gallery.module.scss';
import { Loading } from '@cool/cool-ui';
import { message } from '@/libs/we-chat-mp-ui/src';
import { IPreviewSubscribeMessageType } from '.';

interface IGalleryProps {
  type: IPreviewSubscribeMessageType;
  onItemTap?: (item: Wechat.Message.IMessageSubscribeItem) => void;
}

export default forwardRef(
  (
    { type, onItemTap }: PropsWithChildren<IGalleryProps>,
    ref: RefObject<{
      reloadData: () => void;
    }>,
  ) => {
    const [state, setState] = useImmerState<Wechat.Message.IMessageSubscribeItem[]>([]);
    const [isLoading, setIsLoading] = useImmerState(false);

    const initData = usePersistFn(async () => {
      setIsLoading(() => true);
      try {
        const res = await services.subscribe.getTemplateList('wx42b5ded426d66d88');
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
            <ul className={style.GalleryList} style={{ columnGap: state.length > 2 ? '0px' : 'normal' }}>
              {state.map((item) => (
                <li
                  key={item.data.templateId}
                  onClick={() => {
                    onItemTap && onItemTap(item);
                  }}
                >
                  <message.Subscribe
                    info={item.data}
                    type={type}
                    className={style.GalleryItem}
                    style={{ margin: '0 0 6px 0' }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Loading>
    );
  },
);
