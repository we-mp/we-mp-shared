import React, { useState } from 'react';
import { Balloon, BalloonProps, Icon, Tab } from '@cool/cool-ui';

import Emoji, { EMOJI_TYPE } from '../Emoji';
import styles from './index.module.scss';
import { usePersistFn } from 'cool-hooks';

export default ({
  trigger,
  align,
  onSelect,
}: {
  trigger?: any;
  align?: BalloonProps['align'];
  onSelect?: (native: string) => void;
}) => {
  const [visible, setVisible] = useState(false);

  const handleSelect = usePersistFn((emojiText: string) => {
    onSelect?.(emojiText);
    setVisible(false);
  });

  return (
    <Balloon
      trigger={trigger ?? <Icon type="smile" className={styles.Emoticon} size={15} />}
      triggerType="click"
      closable={false}
      needAdjust
      align={align ?? 'bl'}
      visible={visible}
      popupStyle={{ padding: 4, maxWidth: '310px' }}
      onVisibleChange={(v) => {
        setVisible(v);
      }}
    >
      <Tab>
        <Tab.Item title="微信">
          <Emoji onSelect={handleSelect} />
        </Tab.Item>
        <Tab.Item title="Emoji">
          <Emoji onSelect={handleSelect} type={EMOJI_TYPE.NATIVE} />
        </Tab.Item>
      </Tab>
    </Balloon>
  );
};
