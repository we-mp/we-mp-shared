import React from 'react';

import styles from './index.module.scss';

export default ({ name }: { name: string }) => {
  return <span className={styles.TagItem}>{name}</span>;
};
