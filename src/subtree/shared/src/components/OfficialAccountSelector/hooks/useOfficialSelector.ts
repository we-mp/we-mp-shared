import { usePersistFn } from 'cool-hooks';
import { useState, useMemo } from 'react';
import { IOfficialSelectorProps } from '..';
import catchAndShowError from '../../../libs/catchAndShowError';
import { IGroupOfficeAccountList, IGroupOfficeAccountItem, IOfficeAccountItem } from '../../../models/OfficialAccount';

const useOfficialSelector = ({ getList }: { getList: IOfficialSelectorProps['getList'] }) => {
  const [state, setState] = useState<IGroupOfficeAccountList>({
    page: 10,
    pageSize: 10,
    total: 0,
    last: false,
    list: [],
  });

  const list = useMemo(() => {
    const result: IGroupOfficeAccountItem[] = [...state.list];

    if (state.list.length > 1) {
      result.unshift({ id: -1, name: '所有', officialInfoList: [], masterId: 0 });
      state.list.forEach((item) => {
        item.officialInfoList.forEach((childItem) => {
          result[0].officialInfoList.push(childItem);
        });
      });
    }

    return result;
  }, [state.list]);

  const listAll = useMemo<IOfficeAccountItem[]>(() => (list.length ? list[0].officialInfoList : []), [list]);

  const dataSource = useMemo(() => {
    if (!list.length) return [];
    return list[0].officialInfoList.map((item) => ({ label: item.nickname, value: item.id }));
  }, [list]);

  const initData = usePersistFn(async () => {
    if (!getList) return;
    try {
      // const res = await services.groupOfficial.getList();
      const res = await getList();
      setState(res);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  return {
    list,
    listAll,
    dataSource,
    state,
    initData,
  };
};

export default useOfficialSelector;
