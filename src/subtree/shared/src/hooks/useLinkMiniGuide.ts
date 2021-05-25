import { AxiosError } from 'axios';
import { useComponentApi } from 'cool-hooks';
import LinkMiniPop from '../components/LinkMiniPop';
import { IMiniProgramCheckItem, IMiniProgramCheckResult } from '../models/MiniProgram';

interface IMiniGuideInfo {
  list: IMiniProgramCheckResult['list'];
  onOk?: () => void;
  onClose?: (list: IMiniProgramCheckItem[]) => void;
}

export default () => {
  const [LinkMiniPopApi, LinkMiniPopPlaceholder] = useComponentApi(LinkMiniPop, {
    list: [],
  });

  function handleGuide({ list, onOk, onClose }: IMiniGuideInfo) {
    LinkMiniPopApi.show({
      list,
      onOk,
      onClose: () => {
        onClose?.(list);
      },
    });
  }

  function handleLinkError(err: any, extraOptions: Partial<IMiniGuideInfo>) {
    let canContinue = true;
    if (err.isAxiosError) {
      const requestErr = err as AxiosError<IResponse<IMiniProgramCheckResult>>;
      if (requestErr.response && requestErr.response.data.code === 40019) {
        const { list } = requestErr.response.data.data;
        handleGuide({
          ...extraOptions,
          list,
        });
        canContinue = false;
      }
    }

    return canContinue;
  }

  return { handleGuide, handleLinkError, LinkMiniPopPlaceholder };
};
