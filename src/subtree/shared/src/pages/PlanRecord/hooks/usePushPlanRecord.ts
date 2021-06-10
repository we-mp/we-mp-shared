import { useParams } from 'ice';
import { useState } from 'react';
import { usePersistFn, useUpdateEffect, useMount } from 'cool-hooks';

import catchAndShowError from '../../../libs/catchAndShowError';
import { IPushPlanRecordItem } from '../../../models/PushPlanNew';

const usePushPlanRecord = ({
  handlers,
}: {
  handlers: {
    getRecordList: (
      planId: number,
      page?: number,
      extraOptions?: {
        pageSize?: number | undefined;
      },
    ) => Promise<IResponse<IPage<IPushPlanRecordItem>>>;
  };
}) => {
  const params =
    useParams<{
      id: string;
    }>();
  const [page, setPage] = useState(1);

  const [listInfo, setListInfo] = useState<IPage<IPushPlanRecordItem>>({
    list: [],
    last: false,
    total: 0,
    page: -1,
    pageSize: 10,
  });

  const initData = usePersistFn(async () => {
    const nextPage = Math.max(page - 1, 0);

    try {
      const result = await handlers.getRecordList(Number(params.id), nextPage);
      setListInfo(() => result.data);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  const handleOnPaginationChange = usePersistFn((currentPage: number) => {
    setPage(currentPage);
  });

  useUpdateEffect(() => {
    initData();
  }, [initData, page]);

  useMount(() => {
    initData();
  });

  return {
    listInfo,
    handleOnPaginationChange,
  };
};

export default usePushPlanRecord;
