import User from '@/subtree/shared/src/services/User';
import Login from '@/subtree/shared/src/services/Login';
import GroupOfficial from '@/subtree/shared/src/services/GroupOfficial';
import OfficialAccount from '@/subtree/shared/src/services/OfficialAccount';
import MiniProgram from '@/subtree/shared/src/services/MiniProgram';
import Fans from '@/subtree/shared/src/services/Fans';
import Member from '@/subtree/shared/src/services/Member';
import Wallet from '@/subtree/shared/src/services/Wallet';

export default {
  login: new Login(),
  user: new User(),
  wallet: new Wallet(),
  miniProgram: new MiniProgram(),
  groupOfficial: new GroupOfficial(),
  officialAccount: new OfficialAccount(),
  fans: new Fans(),
  member: new Member(),
};
