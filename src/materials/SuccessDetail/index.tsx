/* eslint-disable @typescript-eslint/indent */
/* eslint-disable max-len */
import { Button, HorizontalDivider, Typography } from '@cool/cool-ui';
import React from 'react';
import QueueAnim from 'rc-queue-anim';

import cssVars from '../../assets/css/var';

const { H1 } = Typography;

function SuccessDetail({ animation = true, onOk }: { animation?: boolean; onOk?: () => void }) {
  const queueAnimProps = animation
    ? {
        delay: 300,
      }
    : {
        delay: 0,
        interval: 0,
        duration: 0,
      };
  return (
    <div style={{ textAlign: 'center', minHeight: 260 }}>
      <QueueAnim type="scale" {...queueAnimProps}>
        <div key="a" style={{ color: cssVars['$color-success-3'] }}>
          <svg
            viewBox="64 64 896 896"
            focusable="false"
            data-icon="check-circle"
            width={100}
            height={100}
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm193.5 301.7l-210.6 292a31.8 31.8 0 01-51.7 0L318.5 484.9c-3.8-5.3 0-12.7 6.5-12.7h46.9c10.2 0 19.9 4.9 25.9 13.3l71.2 98.8 157.2-218c6-8.3 15.6-13.3 25.9-13.3H699c6.5 0 10.3 7.4 6.5 12.7z" />
          </svg>
        </div>

        <H1 key="b">创建成功</H1>
        <p key="c" style={{ fontSize: 14, marginTop: -4 }}>
          我们将会开始拉取你的订单
        </p>
        <HorizontalDivider height={20} color="#fff" />
        <Button key="d" type="primary" style={{ minWidth: '100px' }} onClick={onOk}>
          知道了
        </Button>
      </QueueAnim>
    </div>
  );
}

export default SuccessDetail;
