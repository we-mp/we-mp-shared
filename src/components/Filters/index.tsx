/* eslint-disable @typescript-eslint/indent */
import { Button, CascaderSelect, Grid, Icon, Select } from '@alifd/next';
import React, { useEffect, useMemo, useState } from 'react';
import styles from './index.module.scss';

const { Row, Col } = Grid;

export type IFilters = Array<{
  type: {
    value: string;
    label: string;
  };
  condition: {
    list: Array<{
      value: string;
      label: string;
    }>;
  };
  result: {
    type?: 'select' | 'multipleSelect';
    list: Array<{
      value: string;
      label: string;
    }>;
  };
}>;

export default ({
  filters,
  isEditing,
  value,
  closeable = true,
  onChange,
  onDelete,
}: {
  filters: IFilters;
  isEditing: boolean;
  value: { type: string; condition: string; result: string[] };
  closeable?: boolean;
  onChange: (payload: { type: string; condition: string; result: string[] }) => void;
  onDelete: () => void;
}) => {
  const [type, setType] = useState(value.type);
  const [condition, setCondition] = useState(value.condition);
  const [result, setResult] = useState(value.result);

  const typeList = useMemo<Array<{ label: string; value: string }>>(() => {
    return filters.map((item) => item.type);
  }, [filters]);

  const currentFilterItem = useMemo(() => {
    return filters.find((item) => item.type.value === type);
  }, [filters, type]);

  const [conditionList, resultList] = [currentFilterItem?.condition.list, currentFilterItem?.result.list];

  const resultType = currentFilterItem?.result.type;

  const ResultComp = useMemo(() => {
    switch (resultType) {
      case 'multipleSelect':
        return (
          <CascaderSelect
            className={`${styles.ArticleSelect} ${styles.ArticleSelectThird}`}
            dataSource={resultList?.map((item) => ({
              ...item,
              value: String(item.value),
            }))}
            multiple
            value={result}
            showSearch
            followTrigger
            notFoundContent="无选项"
            popupProps={{
              wrapperClassName: styles.ArticleSelectMultiple,
            }}
            // @ts-ignore 类型缺失
            isPreview={!isEditing}
            listClassName={styles.ArticleSelectMultiple}
            footer={<span className={styles.ArticleSelectFooter}>仅展示所选目标公众号的共有标签</span>}
            onChange={(val: string[]) => {
              setResult(val);
              onChange({
                ...value,
                result: val,
              });
            }}
          />
        );
      case 'select':
      default:
        return (
          <Select
            isPreview={!isEditing}
            style={{ width: '100%' }}
            value={result.length > 0 ? result[0] : undefined}
            dataSource={resultList}
            onChange={(val: string) => {
              const newVal = [val];
              setResult(newVal);
              onChange({
                ...value,
                result: newVal,
              });
            }}
          />
        );
    }
  }, [isEditing, onChange, result, resultList, resultType, value]);

  useEffect(() => {
    setType(value.type);
    setCondition(value.condition);
    setResult(value.result);
  }, [value]);

  return (
    <>
      <Row gutter={12}>
        <Col>
          <Select
            isPreview={!isEditing}
            value={type}
            dataSource={typeList}
            onChange={(val) => {
              setType(val);

              const findItem = filters.find((item) => item.type.value === val);
              if (!findItem || !findItem.condition.list.length) return;

              onChange({
                condition: findItem.condition.list[0].value,
                result: [],
                type: val,
              });
            }}
          />
        </Col>
        <Col span={5}>
          <Select
            isPreview={!isEditing}
            value={condition}
            dataSource={conditionList}
            onChange={(val) => {
              setCondition(val);
              onChange({
                ...value,
                condition: val,
              });
            }}
          />
        </Col>
        <Col span={10}>{ResultComp}</Col>
        <Col span={2}>
          {isEditing && closeable && (
            <Button onClick={onDelete} className="ml2n" text warning>
              <Icon
                type="close"
                style={{
                  color: '#78797a',
                }}
              />
            </Button>
          )}
        </Col>
      </Row>
    </>
  );
};
