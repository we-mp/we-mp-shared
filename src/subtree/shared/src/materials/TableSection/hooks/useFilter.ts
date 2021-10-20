import { usePersistFn } from 'cool-hooks';
import { useState, useMemo } from 'react';
import { ITableSectionFormItem } from '..';

export default ({
  defaultInitValues,
  formItems,
  dataSources,
  defaultValue = [],
  onChange,
}: {
  defaultInitValues: object;
  formItems: ITableSectionFormItem[];
  dataSources: object;
  defaultValue: string[];
  onChange: (type: 'clear' | 'change', data?: string | string[]) => void;
}) => {
  const [filterValue, setFilterValue] = useState(defaultValue);
  const [initValues, setFilterInitValues] = useState(() => defaultInitValues);

  const filterOptions = useMemo(() => {
    return formItems.map((item) => {
      return {
        label: item.label,
        value: item.key,
        disabled: item.required,
        title: `${item.label}${item.required ? '(必选)' : ''}`,
        key: item.key,
      };
    });
  }, [formItems]);

  const onFilterSelect = usePersistFn((selectKeys: string[]) => {
    setFilterValue(selectKeys);

    // STEP: 没有的值 => 恢复默认值
    const changeValues = formItems.filter((item) => !selectKeys.includes(item.key)).map((item) => item.key);
    return { changeValues };
  });

  const filterProps = useMemo(
    () => ({
      formItems,
      initValues,
      dataSources,
      filterOptions,
      filterValue,
      onFilterSelect: (selectKeys: string[]) => {
        const { changeValues } = onFilterSelect(selectKeys);
        if (changeValues.length > 0) {
          onChange('change', changeValues);
        }
      },
      onDelete: (key: string) => {
        setFilterValue((pre) => pre.filter((curItem) => curItem !== key));
        onChange('clear', key);
      },
      onDeleteAll: () => {
        setFilterValue(filterProps.filterOptions.filter((item) => item.disabled).map((item) => item.key));
        onChange('clear');
      },
    }),
    [dataSources, filterOptions, filterValue, formItems, initValues, onChange, onFilterSelect],
  );

  return {
    setFilterInitValues,
    filterProps,
  };
};
