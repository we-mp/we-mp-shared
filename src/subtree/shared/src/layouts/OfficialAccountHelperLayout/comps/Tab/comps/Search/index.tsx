import SearchOfficial from '@/subtree/shared/src/components/SearchOfficial';
import React from 'react';
import styles from './index.module.scss';

function Search({
  style,
  list,
  onItemTap,
}: {
  style?: React.CSSProperties;
  list: Array<{ label: string; value: string }>;
  onItemTap: (value: string) => void;
}) {
  return (
    <div className={styles.Container} style={style}>
      <SearchOfficial
        list={list}
        baseBtnStyle={{ border: 'none', background: 'transparent', height: 32 }}
        baseBtnIconStyle={{ color: '#333', transform: 'translate3d(0,2px,0)' }}
        onItemTap={onItemTap}
      />
    </div>
  );
}

export default Search;
