import React from 'react';
import Nav from '../Nav';

import style from './index.module.scss';

function Side({ pathname }: { pathname: string }) {
  return (
    <div className={`${style.Side} ${style.SideFold}`}>
      <div className={style.SideContainer} style={{ display: 'block' }}>
        <Nav pathname={pathname} isFold />
      </div>
    </div>
  );
}

export default Side;
