import UserStore from '@/subtree/shared/src/store/User';
import { Button, Dialog, Message, Progress } from '@alifd/next';
import React from 'react';
import { openExpandOfficialAccessiblePopup } from './ExpandOfficialAccessible';
import VipUpgrade from './VipUpgrade';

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
              if (userState.userInfo.vipInfo.isExperience) {
                Message.notice('请先升级为正式会员');
                Dialog.show({
                  footer: false,
                  className: 'p-0 rounded-lg!',
                  content: <VipUpgrade userState={userState} />,
                });
              } else if (userState.userInfo.vipInfo.officialNum === 10000) {
                Dialog.alert({
                  title: '已达上限，无需扩容',
                  content: '请联系客服进行处理',
                  footerActions: ['ok'],
                  closeMode: [],
                });
              } else {
                openExpandOfficialAccessiblePopup({ userState });
              }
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
