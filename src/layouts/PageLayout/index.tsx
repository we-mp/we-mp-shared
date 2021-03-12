import React, { PropsWithChildren } from 'react';

import style from './index.module.scss';

import Side from './comps/Side';

export default ({ children, pathname }: PropsWithChildren<{ pathname: string }>) => {
  return (
    <div className={style.LayoutBasic}>
      <Side pathname={pathname} />
      <div className={style.Container}>{children}</div>
    </div>
  );
};
