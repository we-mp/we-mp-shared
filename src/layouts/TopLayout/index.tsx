import React from 'react';

import UserStore from '@/subtree/shared/src/store/User';
import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

// Comps
import FrameworkLayout from '../FrameworkLayout';
import WalletStore from '@/subtree/shared/src/store/Wallet';

const TopLayout = (props: {
  children: React.ReactNode;
  pathname: string;
  appLeave: { path: string };
  appEnter: { path: string };
}) => {
  return (
    <UserStore.Provider>
      <officialAccountStore.Provider>
        <WalletStore.Provider>
          <FrameworkLayout {...props}>{props.children}</FrameworkLayout>
        </WalletStore.Provider>
      </officialAccountStore.Provider>
    </UserStore.Provider>
  );
};

export default TopLayout;
