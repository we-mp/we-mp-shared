import { useState, useEffect } from 'react';
import useQueryPageInfo from './useQueryPageInfo';

const useTableSelectRowKeys = () => {
  const [pageInfo] = useQueryPageInfo();
  const [selectRowKeys, setSelectRowKeys] = useState<number[]>([]);

  useEffect(() => {
    setSelectRowKeys([]);
  }, [pageInfo.page]);

  return [selectRowKeys, setSelectRowKeys] as const;
};

export default useTableSelectRowKeys;
