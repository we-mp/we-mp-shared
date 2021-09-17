import { Button, form } from '@cool/cool-ui';
import React, { useState } from 'react';

import styles from './index.module.scss';
import FormDialogStyles from '@/subtree/shared/src/components/FormDialog/index.module.scss';
import { CascaderSelect } from '@alifd/next';
import { useMount } from 'ahooks';

function TagSelect({
  userList = [],
  mode,
  tagList,
  initialTagsIds,
  selectTagsIds,
  onTargetTagsIdsChange,
  onCreateTag,
  onModeChange,
}: {
  userList: Array<{
    id: number;
    avatar: string;
  }>;
  mode: 'add' | 'delete';
  tagList: Array<{ value: number; label: string; disabled?: boolean }>;
  initialTagsIds: number[];
  selectTagsIds: number[];
  onTargetTagsIdsChange: (ids: number[]) => void;
  onCreateTag: () => void;
  onModeChange: (mode: 'add' | 'delete') => void;
}) {
  const [selectWidth, setSelectWidth] = useState(0);

  useMount(() => {
    const SelectMultipleDom = document.getElementById('selectMultiple');
    if (!SelectMultipleDom) return;
    setSelectWidth(SelectMultipleDom.offsetWidth);
  });

  return (
    <>
      <div className={FormDialogStyles.Form} style={{ margin: 0 }} id="formBox">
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
        <div id="selectMultiple">
          <CascaderSelect
            size="large"
            className="mt1n mb1n"
            style={{ width: '100%' }}
            placeholder="请选择标签"
            dataSource={tagList.map((item) => ({ ...item, value: String(item.value) }))}
            multiple
            showSearch
            defaultValue={initialTagsIds.map((item) => String(item))}
            value={selectTagsIds.map((item) => String(item))}
            notFoundContent="无选项"
            popupProps={{
              wrapperClassName: styles.SelectMultiple,
              wrapperStyle: { width: selectWidth },
            }}
            listStyle={{ width: selectWidth }}
            onChange={(value) => {
              if (typeof value === 'string') return;
              onTargetTagsIdsChange(value.map((item) => Number(item)));
            }}
          />
        </div>
      </div>
    </>
  );
}

export default TagSelect;
