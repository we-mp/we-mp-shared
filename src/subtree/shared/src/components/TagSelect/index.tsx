import { Button, form, Menu } from '@cool/cool-ui';
import React, { useMemo, useState } from 'react';

import styles from './index.module.scss';
import FormDialogStyles from '@/subtree/shared/src/components/FormDialog/index.module.scss';
import { usePersistFn } from 'ahooks';
import { Checkbox } from '@alifd/next';

function TagSelect({
  userList = [],
  mode,
  tagList,
  initialTagsIds = [],
  selectTagsIds = [],
  onTargetTagsIdsChange,
  onCreateTag,
  onModeChange,
}: {
  userList: Array<{
    id: number;
    avatar: string;
  }>;
  mode: 'add' | 'delete';
  tagList: Array<{ value: number; label: string }>;
  initialTagsIds: number[];
  selectTagsIds: number[];
  onTargetTagsIdsChange: (ids: number[]) => void;
  onCreateTag: () => void;
  onModeChange: (mode: 'add' | 'delete') => void;
}) {
  const [searchLabel, setSearchLabel] = useState('');

  const hasSearchResult = useMemo(() => {
    let result = false;
    for (let i = 0, len = tagList.length; i < len; i += 1) {
      if (tagList[i].label.indexOf(searchLabel) > -1) {
        result = true;
        break;
      }
    }
    return result;
  }, [searchLabel, tagList]);

  const onSelectChange = usePersistFn((checked: boolean, value: number) => {
    const tempIds = JSON.parse(JSON.stringify(selectTagsIds)) as number[];
    if (checked) {
      tempIds.push(value);
    } else {
      tempIds.splice(
        tempIds.findIndex((item) => item === value),
        1,
      );
    }
    onTargetTagsIdsChange(tempIds);
  });

  return (
    <>
      <div className={FormDialogStyles.Form} style={{ margin: 0 }}>
        <div style={{ display: userList.length > 0 ? 'block' : 'none' }}>
          <span className={FormDialogStyles.FormLabel}>目标用户</span>
          <ul className={`${styles.AvatarList} mb1n`}>
            {userList.map((item) => (
              <li
                key={item.id}
                className={styles.AvatarItem}
                style={{
                  backgroundImage: `url(${item.avatar})`,
                }}
              />
            ))}
          </ul>

          {userList.length > 1 && (
            <>
              <span className={FormDialogStyles.FormLabel}>打标规则</span>
              <form.Radio.Group
                value={mode}
                className="mt1n mb3n"
                onChange={(e) => {
                  onModeChange(e as 'add' | 'delete');
                }}
              >
                <form.Radio value="add">追加</form.Radio>
                <form.Radio value="delete">删除</form.Radio>
              </form.Radio.Group>
            </>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span className={FormDialogStyles.FormLabel}>选择标签</span>
          <Button
            type="primary"
            size="small"
            style={{
              fontWeight: 'normal',
            }}
            onClick={onCreateTag}
            text
          >
            + 新建标签
          </Button>
        </div>
        <form.Select
          size="large"
          mode="multiple"
          showSearch
          style={{ width: '100%' }}
          placeholder="请选择标签"
          className="mt1n mb1n"
          defaultValue={initialTagsIds}
          menuProps={{
            hasSelectedIcon: false,
          }}
          value={selectTagsIds}
          dataSource={tagList}
          searchValue={searchLabel}
          popupContent={
            <Menu style={{ maxHeight: 260, overflow: 'auto' }}>
              {tagList.map((item) => {
                return (
                  <Menu.Item
                    key={item.label}
                    style={{ display: item.label.indexOf(searchLabel) > -1 ? 'block' : 'none' }}
                  >
                    <Checkbox
                      style={{ display: 'block' }}
                      value={item.value}
                      checked={selectTagsIds.findIndex((selectItem) => selectItem === item.value) > -1}
                      onChange={(checked) => {
                        onSelectChange(checked, item.value);
                        setSearchLabel('');
                      }}
                    >
                      {item.label}
                    </Checkbox>
                  </Menu.Item>
                );
              })}
              {(tagList.length <= 0 || !hasSearchResult) && <Menu.Item>无选项</Menu.Item>}
            </Menu>
          }
          onRemove={(item: { label: string; value: number }) => {
            onSelectChange(false, item.value);
            setSearchLabel('');
          }}
          onSearch={(value) => {
            setSearchLabel(value);
          }}
        />
      </div>
    </>
  );
}

export default TagSelect;
