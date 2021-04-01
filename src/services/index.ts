import Login from '@/subtree/shared/src/services/Login';
import GroupOfficial from '@/subtree/shared/src/services/GroupOfficial';
import OfficialAccount from '@/subtree/shared/src/services/OfficialAccount';
import MiniProgram from '@/subtree/shared/src/services/MiniProgram';

export default {
  login: new Login(),
  miniProgram: new MiniProgram(),
  groupOfficial: new GroupOfficial(),
  officialAccount: new OfficialAccount(),
};
