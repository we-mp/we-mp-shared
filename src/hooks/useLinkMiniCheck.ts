import services from '@/services';
import { useComponentApi } from 'cool-hooks';
import { Wechat } from 'wechat-mp-specs/typings/message';
import LinkMiniPop from '../components/LinkMiniPop';

export default () => {
  const [LinkMiniPopApi, LinkMiniPopPlaceholder] = useComponentApi(LinkMiniPop, {
    list: [],
  });

  async function getCheckOfficialIds(officialId: number) {
    const res = await services.linkOfficial.check(officialId);
    const { isMaster, slaveIds } = res.data;

    let officialIds: number[] = [officialId];

    if (isMaster) {
      officialIds = officialIds.concat(slaveIds);
    }

    return Promise.resolve(officialIds);
  }

  async function checkMessageList(checkOfficialIds: number[], list: Wechat.Message.IMessageItem[], onOk?: () => void) {
    let canContinues = true;

    // STEP: 先进行关联小程序逻辑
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
    getCheckOfficialIds,
    checkMessageList,
    LinkMiniPopPlaceholder,
  };
};
