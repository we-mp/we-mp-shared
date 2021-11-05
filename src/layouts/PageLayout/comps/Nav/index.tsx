import { INavItem, findNavIdx } from '@/layouts/BasicLayout/navConfig';
import { appHistory } from '@ice/stark';
import React, { useEffect, useState } from 'react';
import { Icon } from '@cool/cool-ui';

import './index.scss';
import { Balloon, Nav } from '@alifd/next';
import { usePersistFn } from 'cool-hooks';

export default ({ pathname, isFold, navList }: { navList: INavItem[]; isFold: boolean; pathname: string }) => {
  const [selectKeys, setSelectKeys] = useState<string[]>([]);

  const updateSelectKeys = usePersistFn(() => {
    const navIdx = findNavIdx(pathname, navList);
    if (navIdx < 0) {
      setSelectKeys([]);
      return;
    }

    const subNavIdx = findNavIdx(pathname, navList[navIdx].child ?? []);
    if (subNavIdx < 0) {
      setSelectKeys([navList[navIdx].key]);
      return;
    }

    setSelectKeys([navList[navIdx].child![subNavIdx].key]);
  });

  useEffect(() => {
    updateSelectKeys();
  }, [pathname, navList, updateSelectKeys]);

  return (
    <Nav
      className="PageLayoutNav"
      embeddable
      iconOnly={isFold}
      hasArrow={!isFold}
      triggerType="hover"
      mode="popup"
      popupAutoWidth={false}
      popupProps={{ className: 'PageLayoutSubNav' }}
      selectedKeys={selectKeys}
    >
      {navList.map((item) => {
        return item.child ? (
          <Nav.SubNav
            key={item.key}
            icon={<Icon type={item.icon} size={22} />}
            label={item.name}
            onClick={() => {
              if (item.child) return;
              appHistory.push(item.path);
            }}
          >
            {item.child?.map((itemItem) => {
              return (
                <Nav.Item
                  key={itemItem.key}
                  icon={itemItem.icon}
                  onClick={() => {
                    appHistory.push(itemItem.path);
                  }}
                >
                  {itemItem.name}
                </Nav.Item>
              );
            })}
          </Nav.SubNav>
        ) : (
          <Nav.Item
            key={item.key}
            icon={
              <Balloon.Tooltip
                popupProps={{ offset: [24, 0] }}
                className="next-tooltip-black"
                align="r"
                trigger={<Icon type={item.icon} size={22} />}
              >
                {item.name}
              </Balloon.Tooltip>
            }
            onClick={() => {
              if (item.child) return;
              appHistory.push(item.path);
            }}
          />
        );
      })}
    </Nav>
  );
};
