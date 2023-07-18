import React, { useEffect, useState } from 'react';
import { Button, Icon, form } from '@cool/cool-ui';

import {
  EPushTargetType,
  IPushTargetFilterItem,
  IPushTargetFilterTagsItem,
} from '@/subtree/shared/src/models/PushTarget';

import formStyles from '@/subtree/shared/src/assets/css/form.module.scss';
import styles from './index.module.scss';
import { Sex } from '@/subtree/shared/src/enum';
import { usePersistFn } from 'cool-hooks';
import services from '@/services';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import SetSelector from '@/subtree/shared/src/components/SetSelector';

const { Radio, Select, CascaderSelect } = form;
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
  {
    label: '标签',
    value: 'tags',
  },
];

const INCLUDE_OPTIONS = {
  sex: [
    {
      label: '包含',
      value: 'true',
    },
    {
      label: '排除',
      value: 'false',
    },
  ],
  tags: [
    {
      label: '任一包含',
      value: 'true',
    },
    {
      label: '任一排除',
      value: 'false',
    },
  ],
};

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
  targetOfficialIds: number[];
  isEditing: boolean;
  targetType: EPushTargetType;
  targetFilters: IPushTargetFilterItem[];
  handleAddFilter: () => void;
  handleDeleteFilter: (itemIdx: number) => void;
  onTypeChange: (value: EPushTargetType) => void;
  handleFilterChange: (itemIdx: number, item: IPushTargetFilterItem) => void;
  typeFilter?: string[];
}

function getIncludeOptionDisabled(type: string, targetFilters: IPushTargetFilterItem[]) {
  const tagFilters = targetFilters.filter((item) => item.type === 'tags');
  return type === 'tags' && tagFilters.length >= 2;
}

function getTypeOptionsDisabled(type: string, targetFilters: IPushTargetFilterItem[]) {
  const tagFilters = targetFilters.filter((item) => item.type === 'tags');
  return type === 'tags' && tagFilters.length >= 2;
}

export default ({
  targetOfficialIds,
  isEditing,
  targetType,
  targetFilters,
  onTypeChange,
  handleAddFilter,
  handleDeleteFilter,
  handleFilterChange,
  typeFilter,
}: Props) => {
  const [tagList, setTagList] = useState<Array<{ label: string; value: string }>>([]);

  const initTagList = usePersistFn(async () => {
    try {
      const { data: result } = await services.tags.getCommon(targetOfficialIds);
      setTagList(() => result.list.map((item) => ({ label: item, value: item })));
    } catch (err) {
      catchAndShowError(err);
    }
  });

  useEffect(() => {
    if (targetOfficialIds.length <= 0) {
      setTagList([]);
      return;
    }
    initTagList();
  }, [initTagList, targetOfficialIds]);

  return (
    <div className="mb5n">
      <Radio.Group
        shape="button"
        value={targetType}
        dataSource={TARGET_OPTIONS}
        isPreview={!isEditing}
        className="next-radio-group-full mt2n"
        onChange={onTypeChange}
      />
      <div
        style={{
          display: targetType === 'particular' ? 'block' : 'none',
        }}
      >
        <SetSelector visible={targetFilters.length > 1 && isEditing}>
          {targetFilters.map((item, itemIdx) => (
            // eslint-disable-next-line react/no-array-index-key
            <article className={`${formStyles.Article} ${styles.Article}`} key={itemIdx}>
              <Select
                value={item.type}
                onChange={(val: IPushTargetFilterItem['type']) => {
                  let isInclude = true;
                  if (targetFilters.filter((filterItem) => filterItem.type === 'tags').length >= 1 && val === 'tags') {
                    isInclude = false;
                  }
                  // @ts-ignore 暂不判断类型强制覆盖
                  handleFilterChange(itemIdx, { ...item, type: val, data: [], isInclude });
                }}
                className={styles.ArticleSelect}
                isPreview={!isEditing}
                autoWidth={false}
                hiddenSelected
              >
                {TYPE_OPTIONS.filter((selectItem) => {
                  if (typeFilter?.length) {
                    return typeFilter.indexOf(selectItem.value) !== -1;
                  } else {
                    return true;
                  }
                }).map((selectItem) => (
                  <Select.Option
                    value={selectItem.value}
                    key={selectItem.value}
                    disabled={getTypeOptionsDisabled(selectItem.value, targetFilters)}
                  >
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
                  {INCLUDE_OPTIONS[item.type as keyof typeof INCLUDE_OPTIONS]?.map((selectItem) => (
                    <Select.Option
                      value={selectItem.value}
                      key={selectItem.value}
                      disabled={getIncludeOptionDisabled(item.type, targetFilters)}
                    >
                      {selectItem.label}
                    </Select.Option>
                  ))}
                </Select>

                {item.type === 'sex' && (
                  <div>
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
                )}

                {item.type === 'tags' && (
                  <div>
                    <CascaderSelect
                      className={`${styles.ArticleSelect} ${styles.ArticleSelectThird}`}
                      dataSource={tagList}
                      multiple
                      value={(item as IPushTargetFilterTagsItem).data}
                      showSearch
                      followTrigger
                      notFoundContent="无选项"
                      popupProps={{
                        wrapperClassName: styles.ArticleSelectMultiple,
                      }}
                      // @ts-ignore type
                      isPreview={!isEditing}
                      listClassName={styles.ArticleSelectMultiple}
                      footer={<span className={styles.ArticleSelectFooter}>仅展示所选目标公众号的共有标签</span>}
                      onChange={(val: Array<IPushTargetFilterItem['type']>) => {
                        handleFilterChange(itemIdx, { ...item, type: 'tags', data: val });
                      }}
                    />
                  </div>
                )}

                {isEditing && (
                  <Button
                    onClick={() => {
                      handleDeleteFilter(itemIdx);
                    }}
                    className="ml2n"
                    text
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
        </SetSelector>

        {isEditing && (
          <button
            className={`${formStyles.AddArticleBtn} ${targetFilters.length > 0 ? '' : 'mt2n'}`}
            onClick={handleAddFilter}
          >
            + 新增筛选条件
          </button>
        )}
      </div>
    </div>
  );
};
