import { useImmerState, usePersistFn } from 'cool-hooks';

export default () => {
  const [openRowKey, setOpenRowKey] = useImmerState(-1);

  const handleRowOpen = usePersistFn(
    (openRowKeys: Array<number | string>, currentRowKey: String, expanded: Boolean) => {
      if (expanded) {
        setOpenRowKey(() => currentRowKey);
        return;
      }

      setOpenRowKey(() => -1);
    },
  );

  return [openRowKey, setOpenRowKey, handleRowOpen] as const;
};
