import React, { useState } from 'react';
import { appHistory } from '@ice/stark';

import style from './index.module.scss';

const MessagePushSubNav = ({ show, onMouseLeave }: { show: boolean; onMouseLeave: () => void }) => (
  <div className={style.SubNav} style={{ display: show ? 'block' : 'none' }} onMouseLeave={onMouseLeave}>
    <ul>
      <li
        className={style.SubNavItem}
        onClick={() => {
          appHistory.push('/push#/plan');
        }}
      >
        <i className={style.SubNavItemIcon} />
        <p>
          <b className={style.SubNavItemName}>智能推送</b>
          <span className={style.SubNavItemDesc}>不限次数，多种智能推送方案</span>
        </p>
      </li>
      <li className={style.SubNavItem}>
        <i className={style.SubNavItemIcon} />
        <p>
          <b className={style.SubNavItemName}>群发推送</b>
          <span className={style.SubNavItemDesc}>公众号默认推送方式</span>
        </p>
      </li>
    </ul>
  </div>
);

export default () => {
  const [hoverIdx, setHoverIdx] = useState(-1);

  return (
    <>
      <header className={style.Header}>
        <img className={style.Logo} />
        <nav className={style.Nav}>
          <a
            className={style.NavItem}
            onMouseEnter={() => {
              setHoverIdx(0);
            }}
          >
            消息推送
            <i />
          </a>
          <MessagePushSubNav
            show={hoverIdx === 0}
            onMouseLeave={() => {
              setHoverIdx(-1);
            }}
          />
        </nav>
        <div className={style.UserInfo} />
      </header>
      <div className={style.Placeholder} />
    </>
  );
};
