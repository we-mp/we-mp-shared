import Plan from './Plan';
import Media from '@/subtree/shared/src/services/Media';
import GroupOfficial from '../subtree/shared/src/services/GroupOfficial';
import OfficialAccount from '@/subtree/shared/src/services/OfficialAccount';

export default {
  plan: new Plan(),
  media: new Media(),
  groupOfficial: new GroupOfficial(),
  officialAccount: new OfficialAccount(),
};
