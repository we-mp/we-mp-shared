/* eslint-disable no-confusing-arrow */
/* eslint-disable @typescript-eslint/indent */
import { Button, Icon } from '@cool/cool-ui';
import { Select } from '@cool/cool-ui/lib/form';
import React, { useMemo, useState } from 'react';

interface ISearchOfficialProps {
  list?: Array<{ id: number; nickname: string }>;
  onItemTap?: (id: number) => void;
}

export default (props: ISearchOfficialProps) => {
  const [isActive, setActive] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const { list, onItemTap } = props;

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

  return isActive ? (
    <Select.AutoComplete
      value={searchValue}
      filterLocal
      dataSource={baseSearchResult}
      size="small"
      fillProps="label"
      innerBefore={<Icon className="ml1n" style={{ color: '#999' }} type="search" />}
      onBlur={() => {
        setActive(false);
        setSearchValue('');
      }}
      onChange={(value, type, item) => {
        if (type === 'itemClick') {
          onItemTap?.(item.value);
          setActive(false);
          setSearchValue('');
        }
      }}
    />
  ) : (
    <Button size="small" onClick={() => setActive(true)}>
      <Icon type="search" style={{ color: '#999' }} />
    </Button>
  );
};
