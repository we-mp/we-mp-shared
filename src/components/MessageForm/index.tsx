import React, { useMemo } from 'react';

import StoreProvider, { IMessageFormProps } from './store';

// Comps
import Article from './comps/Article';

import formStyles from '../../assets/css/form.module.scss';
import { Balloon } from '@cool/cool-ui';

export default (props: IMessageFormProps) => {
  const AddArticleBtnVisible = useMemo(() => {
    let visible = true;
    if (props.isPreview) {
      visible = false;
    }
    if (props.limitCount === 1) {
      visible = false;
    }
    return visible;
  }, [props.isPreview, props.limitCount]);

  const AddArticleBtnDisabled = useMemo(() => {
    let disabled = false;
    if (props.limitCount && props.limitCount > 1 && props.messageList.length >= props.limitCount) {
      disabled = true;
    }
    return disabled;
  }, [props.limitCount, props.messageList.length]);

  return (
    <div className="mt2n">
      <StoreProvider {...props}>
        {props.messageList.map((item, itemIdx) => (
          <Article
            item={item}
            // eslint-disable-next-line react/no-array-index-key
            key={itemIdx}
            itemIdx={itemIdx}
            isImageMultiple={props.isImageMultiple}
            activeQrcodePlanList={props.activeQrcodePlanList}
            insertMode={props.insertMode}
            maxTextLength={props.maxTextLength}
            radioProps={props.radioProps}
            chooseFromMaterial={props.chooseFromMaterial}
            couponList={props.couponList}
            couponType={props.couponType}
          />
        ))}

        <div style={{ position: 'relative' }}>
          <button
            className={`${formStyles.AddArticleBtn} ${AddArticleBtnDisabled ? formStyles.AddArticleBtnDisabled : ''}`}
            style={{
              display: AddArticleBtnVisible ? 'block' : 'none',
            }}
            disabled={AddArticleBtnDisabled}
            onClick={() => {
              if (AddArticleBtnDisabled) return;
              props.onAddItem();
            }}
          >
            + 新增推送内容
          </button>
          <Balloon.Tooltip
            className="next-tooltip-black"
            trigger={
              <div
                style={{
                  display: AddArticleBtnDisabled ? 'block' : 'none',
                  position: 'absolute',
                  zIndex: 1,
                  left: 0,
                  top: 0,
                  width: '100%',
                  height: '100%',
                }}
              />
            }
          >
            {`最多支持${props.limitCount}条回复消息`}
          </Balloon.Tooltip>
        </div>
      </StoreProvider>
    </div>
  );
};
