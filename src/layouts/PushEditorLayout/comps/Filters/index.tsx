import React from 'react';
import { Button, Icon, form } from '@cool/cool-ui';

import { IPushTargetFilterItem, IPushTargetType } from '@/subtree/shared/src/models/PushTarget';

import formStyles from '@/subtree/shared/src/assets/css/form.module.scss';
import styles from './index.module.scss';
import { Sex } from '@/subtree/shared/src/enum';

const { Radio, Select } = form;
const TARGET_OPTIONS = [
  {
    label: '全部粉丝',
    value: 'all',
  },
  {
    label: '按条件筛选',
    value: 'particular',
  },
];
const TYPE_OPTIONS = [
  {
    label: '性别',
    value: 'sex',
  },
];

const INCLUDE_OPTIONS = [
  {
    label: '包含',
    value: 'true',
  },
  {
    label: '不包含',
    value: 'false',
  },
];

const SEX_OPTIONS = [
  {
    label: '男',
    value: String(Sex.BOY),
  },
  {
    label: '女',
    value: String(Sex.GIRL),
  },
  {
    label: '未知',
    value: String(Sex.UNKNOWN),
  },
];

interface Props {
  isEditing: boolean;
  targetType: IPushTargetType;
  targetFilters: IPushTargetFilterItem[];
  handleAddFilter: () => void;
  handleDeleteFilter: (itemIdx: number) => void;
  onTypeChange: (value: IPushTargetType) => void;
  handleFilterChange: (itemIdx: number, item: IPushTargetFilterItem) => void;
}

export default ({
  isEditing,
  targetType,
  targetFilters,
  onTypeChange,
  handleAddFilter,
  handleDeleteFilter,
  handleFilterChange,
}: Props) => {
  return (
    <div className="mb5n">
      <Radio.Group
        shape="button"
        size="large"
        value={targetType}
        dataSource={TARGET_OPTIONS}
        isPreview={!isEditing}
        className="next-radio-group-full mt2n mb2n"
        onChange={onTypeChange}
      />
      <div
        style={{
          display: targetType === 'particular' ? 'block' : 'none',
        }}
      >
        {targetFilters.map((item, itemIdx) => (
          // eslint-disable-next-line react/no-array-index-key
          <article className={`${formStyles.Article} ${styles.Article}`} key={itemIdx}>
            <Select
              value={item.type}
              onChange={(val: IPushTargetFilterItem['type']) => {
                // @ts-ignore 暂不判断类型强制覆盖
                handleFilterChange(itemIdx, { ...item, type: val });
              }}
              className={styles.ArticleSelect}
              isPreview={!isEditing}
              autoWidth={false}
              hiddenSelected
            >
              {TYPE_OPTIONS.map((selectItem) => (
                <Select.Option value={selectItem.value} key={selectItem.value}>
                  {selectItem.label}
                </Select.Option>
              ))}
            </Select>

            <div className={styles.ArticleRight}>
              <Select
                value={item.isInclude ? 'true' : 'false'}
                onChange={(val: IPushTargetFilterItem['type']) => {
                  handleFilterChange(itemIdx, { ...item, isInclude: val === 'true' });
                }}
                className={styles.ArticleSelect}
                isPreview={!isEditing}
                autoWidth={false}
                hiddenSelected
              >
                {INCLUDE_OPTIONS.map((selectItem) => (
                  <Select.Option value={selectItem.value} key={selectItem.value}>
                    {selectItem.label}
                  </Select.Option>
                ))}
              </Select>

              <div
                style={{
                  display: item.type === 'sex' ? 'block' : 'none',
                }}
              >
                <Select
                  value={item.data[0] && String(item.data[0])}
                  onChange={(val: IPushTargetFilterItem['type']) => {
                    handleFilterChange(itemIdx, { ...item, data: [Number(val)] });
                  }}
                  className={`${styles.ArticleSelect} ${styles.ArticleSelectThird}`}
                  isPreview={!isEditing}
                  autoWidth={false}
                  hiddenSelected
                >
                  {SEX_OPTIONS.map((selectItem) => (
                    <Select.Option value={selectItem.value} key={selectItem.value}>
                      {selectItem.label}
                    </Select.Option>
                  ))}
                </Select>
              </div>

              {isEditing && (
                <Button
                  onClick={() => {
                    handleDeleteFilter(itemIdx);
                  }}
                  className="ml2n"
                  text
                  warning
                >
                  <Icon
                    type="close"
                    style={{
                      color: '#78797a',
                    }}
                  />
                </Button>
              )}
            </div>
          </article>
        ))}

        {isEditing && (
          <button className={formStyles.AddArticleBtn} onClick={handleAddFilter}>
            + 新增筛选条件
          </button>
        )}
      </div>
    </div>
  );
};
