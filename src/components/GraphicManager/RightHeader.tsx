import { Button } from '@cool/cool-ui';
import React, { ChangeEvent } from 'react';

import style from './index.module.scss';

function RightHeader() {
  return (
    <div className={style.RightHeader}>
      <b className={style.RightTitle}>图文管理器</b>
    </div>
  );
}

export default RightHeader;
