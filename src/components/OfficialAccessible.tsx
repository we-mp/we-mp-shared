import UserStore from '@/subtree/shared/src/store/User';
import { Button, Message, Progress } from '@alifd/next';
import React from 'react';
import { openExpandOfficialAccessiblePopup } from './ExpandOfficialAccessible';

const OfficialAccessible = ({
  count,
  maxCount,
  type,
  className,
  showBtn = true,
}: {
  count: number;
  maxCount: number;
  type?: 'revert';
  className?: string;
  showBtn?: boolean;
}) => {
  const userState = UserStore.useState();
  return (
    <article className={className}>
      <header className="flex items-center justify-between">
        <div>
          <span className={`${type === 'revert' ? 'text-white text-opacity-40' : 'text-gray-400'} `}>可接入: </span>
          <span>
            {count}/{maxCount}
          </span>
        </div>
        {showBtn && (
          <Button
            text
            type="primary"
            className="ml-6"
            onClick={() => {
              if (maxCount === 10000) {
                Message.notice('可扩充数量已达上限');
                return;
              }
              openExpandOfficialAccessiblePopup({ count, maxCount, userState });
            }}
          >
            扩容
          </Button>
        )}
      </header>
      <div>
        <Progress
          // backgroundColor={'rgba(255,255,255,0.5)'}
          // color={'#fff'}
          textRender={() => ''}
          size="small"
          percent={(count / maxCount) * 100}
        />
      </div>
    </article>
  );
};

export default OfficialAccessible;
