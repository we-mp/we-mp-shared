import services from '@/services';
import { useComponentApi } from 'cool-hooks';
import LinkMiniPop from '../components/LinkMiniPop';

async function getCheckOfficialIds(officialId: number) {
  const res = await services.linkOfficial.check(officialId);
  const { isMaster, slaveIds } = res.data;

  let officialIds: number[] = [officialId];

  if (isMaster) {
    officialIds = officialIds.concat(slaveIds);
  }

  // handleMiniLinkCheck(officialIds, storeState.list);

  return Promise.resolve(officialIds);
}

export default () => {
  const [LinkMiniPopApi, LinkMiniPopPlaceholder] = useComponentApi(LinkMiniPop, {
    list: [],
  });

  async function checkMessageList(officialId: number, list: Wechat.Message.IMessageItem[], onOk?: () => void) {
    let canContinues = true;

    // STEP: 先进行关联小程序逻辑
    const checkOfficialIds = await getCheckOfficialIds(officialId);
    const { data: result } = await services.miniProgram.checkMessage(checkOfficialIds, list);

    if (result.list.length) {
      LinkMiniPopApi.show({
        list: result.list,
        onOk,
      });
      canContinues = false;
    }

    return canContinues;
  }

  return {
    checkMessageList,
    LinkMiniPopPlaceholder,
  };
};
