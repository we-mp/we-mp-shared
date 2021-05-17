import React, { useMemo } from 'react';

import StoreProvider, { IMessageFormProps } from './store';

// Comps
import Article from './comps/Article';

import formStyles from '../../assets/css/form.module.scss';

export default (props: IMessageFormProps) => {
  const AddArticleBtnVisible = useMemo(() => {
    let visible = true;

    if (props.isPreview) {
      visible = false;
    }

    if (props.limitCount && props.messageList.length >= props.limitCount) {
      visible = false;
    }

    return visible;
  }, [props.isPreview, props.limitCount, props.messageList.length]);

  return (
    <div className="mt2n">
      <StoreProvider {...props}>
        {props.messageList.map((item, itemIdx) => (
          <Article
            item={item}
            // eslint-disable-next-line react/no-array-index-key
            key={itemIdx}
            itemIdx={itemIdx}
            insertMode={props.insertMode}
            radioProps={props.radioProps}
          />
        ))}

        <button
          className={formStyles.AddArticleBtn}
          style={{
            display: AddArticleBtnVisible ? 'block' : 'none',
          }}
          onClick={props.onAddItem}
        >
          + 新增推送内容
        </button>
      </StoreProvider>
    </div>
  );
};
