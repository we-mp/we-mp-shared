import { Checkbox } from '@alifd/next';
import { SelectProps } from '@alifd/next/types/select';
import { form, Menu } from '@cool/cool-ui';
import { useImmerState, usePersistFn } from 'cool-hooks';
import React, { useEffect, useMemo } from 'react';

type ISelectMultipleProps = SelectProps & {
  onChange: (value: Array<number | string>) => void;
};

function SelectMultiple({ ...props }: ISelectMultipleProps) {
  const { dataSource = [], defaultValue = [], onChange } = props;
  const [selectValues, setSelectValues] = useImmerState<Array<number | string>>(defaultValue);
  const [searchValue, setSearchValue] = useImmerState('');

  const hasSearchResult = useMemo(() => {
    let result = false;
    for (let i = 0, len = dataSource.length; i < len; i += 1) {
      if (dataSource[i].label.indexOf(searchValue) > -1) {
        result = true;
        break;
      }
    }
    return result;
  }, [dataSource, searchValue]);

  const handleSelectCancel = usePersistFn((value: string | number) => {
    const resultIdx = selectValues.findIndex((selectValue) => selectValue === value);
    if (resultIdx < 0) return;
    setSelectValues((draft) => {
      draft.splice(resultIdx, 1);
    });
  });

  const handleSelect = usePersistFn((value: number | string, checked: boolean) => {
    if (checked) {
      setSelectValues((draft) => {
        draft.push(value);
      });
      return;
    }

    handleSelectCancel(value);
  });

  const submitChange = usePersistFn(() => {
    onChange(selectValues);
  });

  const initSelectValues = usePersistFn((values: Array<number | string> = []) => {
    if (values.length <= 0 || selectValues.length > 0) return;
    setSelectValues(() => values);
  });

  useEffect(() => {
    initSelectValues(defaultValue);
  }, [defaultValue, initSelectValues]);

  useEffect(() => {
    submitChange();
  }, [selectValues, submitChange]);

  return (
    <form.Select
      {...props}
      mode="multiple"
      menuProps={{
        hasSelectedIcon: false,
      }}
      value={selectValues}
      searchValue={searchValue}
      popupContent={
        <Menu style={{ maxHeight: 260, overflow: 'auto' }}>
          {dataSource.map((item) => {
            return (
              <Menu.Item key={item.label} style={{ display: item.label.indexOf(searchValue) > -1 ? 'block' : 'none' }}>
                <Checkbox
                  style={{ display: 'block' }}
                  value={item.value}
                  checked={selectValues.findIndex((selectValue) => selectValue === item.value) > -1}
                  onChange={(checked) => {
                    handleSelect(item.value, checked);
                    setSearchValue(() => '');
                  }}
                >
                  {item.label}
                </Checkbox>
              </Menu.Item>
            );
          })}
          {(dataSource.length <= 0 || !hasSearchResult) && <Menu.Item>无选项</Menu.Item>}
        </Menu>
      }
      onRemove={(item: { label: string; value: number | string }) => handleSelectCancel(item.value)}
      onSearch={(value) => setSearchValue(() => value)}
    />
  );
}

export default SelectMultiple;
