import React from 'react';

import UserStore from '@/subtree/shared/src/store/UserStore';
import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

// Comps
import FrameworkLayout from '../FrameworkLayout';

const TopLayout = (props: {
  children: React.ReactNode;
  pathname: string;
  appLeave: { path: string };
  appEnter: { path: string };
}) => {
  return (
    <UserStore.Provider>
      <officialAccountStore.Provider>
        <FrameworkLayout {...props}>{props.children}</FrameworkLayout>
      </officialAccountStore.Provider>
    </UserStore.Provider>
  );
};

export default TopLayout;
