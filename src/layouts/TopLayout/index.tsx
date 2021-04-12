import UserStore from '@/subtree/shared/src/store/UserStore';
import React from 'react';
import FrameworkLayout from '../FrameworkLayout';

const TopLayout = (props: {
  children: React.ReactNode;
  pathname: string;
  appLeave: { path: string };
  appEnter: { path: string };
}) => {
  return (
    <UserStore.Provider>
      <FrameworkLayout {...props} />
    </UserStore.Provider>
  );
};

export default TopLayout;
