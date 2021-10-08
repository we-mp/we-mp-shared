/* eslint-disable @typescript-eslint/indent */
import services from '@/services';
import { usePersistFn, useRequest } from 'cool-hooks';
import { useMemo } from 'react';
import catchAndShowError from '../libs/catchAndShowError';

export default ({
  onLoadSuccess,
}: {
  onLoadSuccess?: (
    type: 'platform' | 'channel' | 'ad',
    res: IPage<{
      id: number;
      name: string;
    }>,
  ) => void;
} = {}) => {
  const {
    data: adData,
    run: loadAd,
    mutate: mutateAd,
  } = useRequest(services.union.getAdList, {
    manual: true,
    onError: catchAndShowError,
  });
  const {
    data: channelData,
    run: loadChannel,
    mutate: mutateChannel,
  } = useRequest(services.union.getChannelList.bind(services.union), {
    manual: true,
    onError: catchAndShowError,
  });
  const { data: platformData } = useRequest(services.union.getPlatformList.bind(services.union), {
    onSuccess: (res) => {
      onLoadSuccess?.(
        'platform',
        res as IPage<{
          id: number;
          name: string;
        }>,
      ); // CANDO: 很危险
    },
    onError: catchAndShowError,
    paginated: true,
  });

  const dataSources = useMemo<
    Record<'platformId' | 'channelId' | 'adId', Array<{ label: string; value: number; disabled?: boolean }>>
  >(() => {
    return {
      platformId: [
        { label: '全部平台', value: -1 },
        ...(platformData ? platformData.list.map((item) => ({ label: item.name, value: item.id })) : []),
      ],
      channelId: [
        { label: '全部渠道', value: -1 },
        ...(channelData ? channelData.list.map((item) => ({ label: item.name, value: item.id })) : []),
      ],
      adId: [
        { label: '全部推广位', value: -1 },
        ...(adData ? adData.list.map((item) => ({ label: item.adzoneName, value: item.id })) : []),
      ],
    };
  }, [channelData, platformData, adData]);

  const handleChange = usePersistFn(
    (
      name: string,
      value: any,
      currentValue: {
        platformId: number;
      },
    ) => {
      let resetKeys: string[] = [];

      switch (name) {
        case 'platformId':
          resetKeys = [...resetKeys, 'channelId', 'adId'];

          // STEP: 置空广告和渠道
          mutateAd({ page: 0, pageSize: 10, list: [], total: 0, last: true });
          mutateChannel({ page: 0, pageSize: 10, list: [], total: 0, last: true });

          if (value > 0) {
            // STEP: 加载渠道
            loadChannel({ pageSize: 999 }, { platformId: value });
          }

          break;

        case 'channelId':
          resetKeys = [...resetKeys, 'adId'];

          // STEP: 加载广告位
          loadAd({ pageSize: 999 }, { channelId: value, platformId: currentValue.platformId });

          break;

        default:
          break;
      }

      return { resetKeys };
    },
  );

  return {
    dataSources,
    handleChange,
    loadChannel,
  };
};
