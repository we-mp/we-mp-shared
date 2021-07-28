/* eslint-disable no-confusing-arrow */
/* eslint-disable @typescript-eslint/indent */
import { Button, Icon } from '@cool/cool-ui';
import { Select } from '@cool/cool-ui/lib/form';
import React, { useState } from 'react';

interface ISearchOfficialProps {
  baseBtnStyle?: React.CSSProperties;
  baseBtnIconStyle?: React.CSSProperties;
  list?: Array<{ label: string; value: string }>;
  onItemTap?: (id: string) => void;
}

export default (props: ISearchOfficialProps) => {
  const [isActive, setActive] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const { baseBtnStyle, baseBtnIconStyle, list, onItemTap } = props;

  return isActive ? (
    <Select.AutoComplete
      placeholder="搜索"
      autoFocus
      value={searchValue}
      filterLocal
      dataSource={list}
      size="small"
      fillProps="label"
      innerBefore={<Icon className="ml1n" style={{ color: '#999' }} type="search" />}
      onBlur={() => {
        setActive(false);
        setSearchValue('');
      }}
      onChange={(value, type, item) => {
        setSearchValue(value);
        if (type === 'itemClick') {
          onItemTap?.(item.value);
          setActive(false);
          setSearchValue('');
        }
      }}
    />
  ) : (
    <Button size="small" style={baseBtnStyle} onClick={() => setActive(true)}>
      <Icon type="search" style={baseBtnIconStyle} />
    </Button>
  );
};
