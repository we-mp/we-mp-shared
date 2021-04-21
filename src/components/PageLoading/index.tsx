import React from 'react';
import { Loading } from '@cool/cool-ui';

export default () => (
  <div
    style={{
      position: 'fixed',
      left: '50%',
      top: '50%',
      transform: 'translate3d(-50%,-50%,0)',
    }}
  >
    <Loading />
  </div>
);
