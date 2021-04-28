import services from '@/services';
import { useComponentApi } from 'cool-hooks';
import { Wechat } from 'wechat-mp-specs/typings/message';
import LinkMiniPop from '../components/LinkMiniPop';
import { IMiniProgramUseOriginal } from '../models/MiniProgram';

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

  async function getUseMiniAppidList(officialId: number, original: IMiniProgramUseOriginal, planIds?: number[]) {
    const res = await services.miniProgram.getUseList(officialId, original, planIds ?? []);
    const { appids: appidList } = res.data;
    return Promise.resolve(appidList);
  }

  async function checkMessageList(checkOfficialIds: number[], list: Wechat.Message.IMessageItem[], onOk?: () => void) {
    let canContinues = true;

    // STEP: 先进行关联小程序逻辑
    const { data: result } = await services.miniProgram.checkMessage(checkOfficialIds, list);
    const { appids: appIds } = result;

    if (result.list.length) {
      LinkMiniPopApi.show({
        list: result.list,
        onOk,
      });
      canContinues = false;
    }

    return [
      canContinues,
      appIds,
    ] as const;
  }

  async function checkOfficialCopy(checkOfficialIds: number[], appidList: string[], onOk?: () => void) {
    let canContinues = true;

    // STEP: 先进行关联小程序逻辑
    const { data: result } = await services.miniProgram.checkCopy(checkOfficialIds, appidList);
    const { appids: appIds } = result;


    if (result.list.length) {
      LinkMiniPopApi.show({
        list: result.list,
        onOk,
      });
      canContinues = false;
    }

    return [
      canContinues,
      appIds,
    ] as const;
  }

  return {
    getCheckOfficialIds,
    checkMessageList,
    LinkMiniPopPlaceholder,
    getUseMiniAppidList,
    checkOfficialCopy,
  };
};
