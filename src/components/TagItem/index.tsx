import React from 'react';

import styles from './index.module.scss';

export default ({ name, className }: { name: string; className?: string }) => {
  return <span className={`${styles.TagItem} ${className}`}>{name}</span>;
};
