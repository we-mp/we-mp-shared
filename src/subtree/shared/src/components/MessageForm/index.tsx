import React from 'react';

import StoreProvider, { IMessageFormProps } from './store';

// Comps
import Article from './comps/Article';

import formStyles from '../../assets/css/form.module.scss';

export default (props: IMessageFormProps) => {
  return (
    <div className="mt2n">
      <StoreProvider {...props}>
        {props.messageList.map((item, itemIdx) => (
          <Article
            item={item}
            // eslint-disable-next-line react/no-array-index-key
            key={itemIdx}
            itemIdx={itemIdx}
            radioProps={props.radioProps}
          />
        ))}

        <button
          className={formStyles.AddArticleBtn}
          style={{
            display: props.isPreview || !(props.canAdd ?? true) ? 'none' : 'block',
          }}
          onClick={props.onAddItem}
        >
          + 新增推送内容
        </button>
      </StoreProvider>
    </div>
  );
};
