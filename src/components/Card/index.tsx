import { Align, Box, Container, Text } from '@cool/cool-ui';
import React from 'react';
import Colors from '../../colors';
import { Axis, MainAxisAlignment } from '../../const';
import { Card as CardOrigin } from '@alifd/next';

import styles from './index.module.scss';
import { CardHeaderProps, CardProps } from '@alifd/next/types/card';

interface ICardTabsProps {
  list: Array<{ label: string; value: string }>;
  current?: string;
  onChange?: (key: string) => void;
}

export const Tabs = ({ list, current, onChange }: ICardTabsProps) => {
  return (
    <div
      style={{
        transform: 'translate3d(-1px,-7px,0)',
      }}
    >
      <Container height={42}>
        <Box direction={Axis.horizontal} align={MainAxisAlignment.end}>
          {list.map((item, itemIdx) => {
            const isChose = item.value === current;
            return (
              <div
                style={{
                  transform: `translate3d(0,${isChose ? 1 : 0}px,0)`,
                  zIndex: isChose ? 100 : 99 - itemIdx,
                  cursor: 'pointer',
                }}
                key={item.value}
              >
                <div
                  className={`${styles.TabItem} ${isChose && styles.TabItemChose}`}
                  onClick={() => {
                    onChange?.(item.value);
                  }}
                >
                  <div
                    style={{
                      borderTop: `1px solid ${Colors.line1}`,
                      backgroundColor: isChose ? Colors.white : '#f9fafc',
                      borderRadius: isChose || itemIdx === 0 ? '8px 0 0 0' : 0,
                      borderLeft: `1px solid ${Colors.line1}`,
                    }}
                  >
                    <Container height={isChose ? 48 : 42} padding={[isChose ? 5 : 1, 24 + (isChose ? 0 : 0), 0, 32]}>
                      <Align alignment="center">
                        <Text
                          textAlign="center"
                          style={{
                            fontSize: 16,
                            fontWeight: 500,
                            color: isChose ? Colors.subTitle : Colors.caption,
                          }}
                        >
                          {item.label}
                        </Text>
                      </Align>
                    </Container>
                  </div>
                </div>
              </div>
            );
          })}
        </Box>
      </Container>
    </div>
  );
};

const Card = (cardProps: CardProps) => <CardOrigin {...cardProps} />;

Card.Tabs = Tabs;

const Header = ({
  size = 'medium',
  ...cardHeaderProps
}: CardHeaderProps & {
  size?: 'large' | 'medium';
}) => {
  return <CardOrigin.Header {...cardHeaderProps} className={`next-card-header-${size} ${cardHeaderProps.className}`} />;
};

Card.Header = Header;

Card.Media = CardOrigin.Media;
Card.BulletHeader = CardOrigin.BulletHeader;
Card.CollaspeContent = CardOrigin.CollaspeContent;
Card.CollapseContent = CardOrigin.CollapseContent;
Card.Content = CardOrigin.Content;
Card.Actions = CardOrigin.Actions;
Card.Divider = CardOrigin.Divider;

export default Card;
