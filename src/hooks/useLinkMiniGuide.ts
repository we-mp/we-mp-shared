import { useComponentApi } from 'cool-hooks';
import LinkMiniPop from '../components/LinkMiniPop';
import { IMiniProgramCheckResult } from '../models/MiniProgram';

export default () => {
  const [LinkMiniPopApi, LinkMiniPopPlaceholder] = useComponentApi(LinkMiniPop, {
    list: [],
  });

  function handleGuide({
    list,
    onOk,
    onClose,
  }: {
    list: IMiniProgramCheckResult['list'];
    onOk?: () => void;
    onClose?: () => void;
  }) {
    LinkMiniPopApi.show({
      list,
      onOk,
      onClose,
    });
  }

  return { handleGuide, LinkMiniPopPlaceholder };
};
