import Login from '@/subtree/shared/src/services/Login';
import GroupOfficial from '@/subtree/shared/src/services/GroupOfficial';
import OfficialAccount from '@/subtree/shared/src/services/OfficialAccount';

export default {
  login: new Login(),
  groupOfficial: new GroupOfficial(),
  officialAccount: new OfficialAccount(),
};
