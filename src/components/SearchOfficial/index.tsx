/* eslint-disable no-confusing-arrow */
/* eslint-disable @typescript-eslint/indent */
import { SearchProps } from '@alifd/next/types/search';
import { Search } from '@cool/cool-ui/lib/form';
import React, { useMemo, useState } from 'react';

interface ISearchOfficialProps extends SearchProps {
  list?: Array<{ id: number; nickname: string }>;
  activeClassName?: string;
  activePopupStyle?: React.CSSProperties;
  onItemTap?: (id: number) => void;
}

export default (props: ISearchOfficialProps) => {
  const [isActive, setActive] = useState(false);
  const { activeClassName, activePopupStyle, list, onItemTap, ...restProps } = props;

  const baseSearchResult = useMemo(
    () =>
      list
        ? list.map((item) => ({
            label: item.nickname,
            value: String(item.id),
          }))
        : [],
    [list],
  );

  return (
    <Search
      size="medium"
      shape="simple"
      {...restProps}
      popupStyle={{ fontSize: 12, ...activePopupStyle }}
      // @ts-ignore 类型缺失
      followTrigger
      filterLocal
      autoWidth
      hasIcon={!isActive}
      fillProps="label"
      hasClear={isActive}
      dataSource={baseSearchResult}
      style={{ ...restProps.style }}
      className={`${isActive ? props.activeClassName : restProps.className}`}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      onChange={(value, type, item) => {
        if (type === 'itemClick') {
          onItemTap?.(item.value);
        }
      }}
    />
  );
};
