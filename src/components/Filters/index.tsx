/* eslint-disable @typescript-eslint/indent */
import { Button, Grid, Icon, form, Balloon } from '@cool/cool-ui';
import React, { useEffect, useMemo, useState } from 'react';
import styles from './index.module.scss';
import dayjs from 'dayjs';

const { Row, Col } = Grid;
const { NumberPicker, Select, CascaderSelect, DatePicker } = form;

const renderTimeMenuItems = (list: Array<{ value: number }>) =>
  list.map(({ value }) => ({
    value,
    label: value > 9 ? String(value) : `0${value}`,
  }));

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
    type?: 'select' | 'multipleSelect' | 'cascade' | 'date' | 'number';
    suffix?: string;
    list: Array<{
      value: string;
      label: string;
      tip?: string;
      children?: Array<{
        value: string;
        label: string;
        tip?: string;
      }>;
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
            style={{ width: '100%' }}
            className={`${styles.ArticleSelect} ${styles.ArticleSelectThird}`}
            dataSource={resultList?.map((item) => ({
              ...item,
              value: String(item.value),
            }))}
            multiple
            value={result}
            showSearch
            followTrigger
            resultAutoWidth={false}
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
      case 'date':
        return (
          <DatePicker
            isPreview={!isEditing}
            value={result.length > 0 ? Number(result[0]) : undefined}
            style={{ width: '182px' }}
            showTime
            format="YYYY-MM-DD HH:mm:ss"
            timePanelProps={{
              renderTimeMenuItems,
              format: 'HH:mm:ss',
            }}
            onChange={(val) => {
              const date = dayjs(val).valueOf();
              setResult([String(date)]);
              onChange({
                ...value,
                result: [String(date)],
              });
            }}
          />
        );
      case 'cascade':
        return (
          <CascaderSelect
            dataSource={resultList}
            // @ts-ignore 类型缺失
            isPreview={!isEditing}
            style={{ width: '100%' }}
            value={result}
            onChange={(val: string) => {
              setResult([val]);
              onChange({
                ...value,
                result: [val],
              });
            }}
          />
        );
      case 'number':
        return (
          <NumberPicker
            // @ts-ignore 类型缺失
            isPreview={!isEditing}
            style={{ width: '100%' }}
            value={result.length > 0 ? Number(result[0]) : undefined}
            onChange={(val: number) => {
              setResult(val ? [String(val)] : []);
              onChange({
                ...value,
                result: val ? [String(val)] : [],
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
            autoWidth={false}
            itemRender={(item) => {
              return (
                <>
                  {item.label}
                  {item.tip ? (
                    <Balloon.Tooltip
                      className="next-tooltip-black"
                      align="t"
                      trigger={<Icon size="xs" type="help" style={{ marginLeft: '4px' }} />}
                    >
                      {item.tip}
                    </Balloon.Tooltip>
                  ) : null}
                </>
              );
            }}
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
        <Col span={8}>
          <Select
            isPreview={!isEditing}
            value={type}
            dataSource={typeList}
            autoWidth={false}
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
            autoWidth={false}
            onChange={(val) => {
              setCondition(val);
              onChange({
                ...value,
                condition: val,
              });
            }}
          />
        </Col>
        <Col span={8} style={{ boxSizing: 'border-box' }}>
          {ResultComp}
        </Col>
        {currentFilterItem?.result.suffix ? (
          <Col span={2}>
            <div style={{ fontSize: '14px', lineHeight: '34px' }}>{currentFilterItem.result.suffix}</div>
          </Col>
        ) : (
          <Col span={2} />
        )}
        {isEditing && closeable && (
          <Col span={1} align="center">
            <Button onClick={onDelete} text>
              <Icon
                type="close"
                style={{
                  color: '#78797a',
                }}
              />
            </Button>
          </Col>
        )}
      </Row>
    </>
  );
};
