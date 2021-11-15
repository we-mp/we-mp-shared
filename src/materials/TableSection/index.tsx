/* eslint-disable @typescript-eslint/indent */
import React, { ReactNode, useMemo, useState } from 'react';
import {
  TableProps,
  Table,
  Box,
  Pagination,
  PaginationProps,
  Button,
  Icon,
  form,
  MenuButton,
  Field,
} from '@cool/cool-ui';

import { MainAxisAlignment, CrossAxisAlignment, Axis } from '@/subtree/shared/src/const';
import { SelectProps } from '@alifd/next/types/select';
import { usePersistFn } from 'cool-hooks';

const { Form, DatePicker, Select } = form;

interface IFormItemBase<COMP extends new (...args: any) => any> {
  Component: COMP;
  props: ConstructorParameters<COMP>[0] & {
    name: string;
  };
}

interface IFormItem {
  key: string;
  label: string;
  hideLabel?: boolean;
  required?: boolean;
  children: Array<IFormItemBase<typeof DatePicker.RangePicker> | IFormItemBase<typeof Select>>;
}

export type ITableSectionFormItem = IFormItem;

type IPaginationProps = Omit<PaginationProps, 'type'> & {
  type?: PaginationProps['type'];
};

const Footer = ({ paginationProps }: { paginationProps?: IPaginationProps }) => {
  return (
    <Box
      direction={Axis.horizontal}
      justify={MainAxisAlignment.end}
      align={CrossAxisAlignment.center}
      padding={24}
      wrap
    >
      <span className="next-pagination-size-selector-title" style={{ fontSize: '12px', lineHeight: '30px' }}>
        共 {paginationProps?.total || 0} 条记录，
      </span>
      <Pagination
        pageSizeSelector="dropdown"
        shape="no-border"
        className="hide-display theme-2"
        style={{ textAlign: 'right' }}
        size="small"
        {...paginationProps}
        type={paginationProps?.type ?? 'normal'}
      />
    </Box>
  );
};

interface IFilterToolbarProps {
  field?: Field;
  filterValue?: string[];
  formItems?: ITableSectionFormItem[];
  initValues?: object;
  dataSources?: object;
  filterOptions?: IFilterOption[];
  onDelete?: (key: string) => void;
  onDeleteAll?: () => void;
  onFilterSelect?: (selectedKeys: any[], item: any, extra: any) => void;
}

const FilterToolbar = ({
  field,
  filterValue,
  formItems,
  initValues,
  dataSources,
  filterOptions,
  onFilterSelect,
  onDelete,
  onDeleteAll,
}: IFilterToolbarProps) => {
  const [btnAddPopupVisible, setBtnAddPopupVisible] = useState(false);

  return (
    <div
      style={{
        borderTop: '1px solid #edeff2',
        background: '#f8fafb',
        display: !filterValue || filterValue.length === 0 ? 'none' : 'block',
      }}
    >
      <Box direction={Axis.horizontal} justify={MainAxisAlignment.spaceBetween} align={CrossAxisAlignment.center} wrap>
        <Box direction={Axis.horizontal} align={CrossAxisAlignment.center} padding={[12, 24, 0, 24]} wrap>
          <Icon type="filter" size="small" style={{ opacity: 0.8, margin: '0 8px 12px 0' }} />

          <Form
            labelTextAlign="left"
            className="table-filter"
            size="small"
            field={field}
            style={{
              marginRight: '8px',
            }}
            colon
            inline
          >
            {formItems?.map((item) => (
              <Form.Item
                key={item.key}
                label={item.hideLabel ? '' : item.label}
                style={{ display: filterValue?.includes(item.key) ? 'inline-block' : 'none' }}
              >
                {item.children.map((childItem) => {
                  const dataSource = (childItem.props as SelectProps).dataSource || dataSources?.[childItem.props.name];

                  return (
                    // @ts-ignore comp
                    <childItem.Component
                      key={childItem.props.name}
                      {...field?.init(
                        childItem.props.name,
                        {
                          initValue: initValues?.[childItem.props.name],
                        },
                        childItem.props,
                      )}
                      {...(dataSource ? { dataSource } : {})}
                    />
                  );
                })}

                {item.required ? (
                  <div style={{ width: '8px', display: 'inline-block' }} />
                ) : (
                  <Icon
                    type="close"
                    className="table-filter-item-del"
                    onClick={() => {
                      onDelete?.(item.key);
                    }}
                  />
                )}
              </Form.Item>
            ))}
          </Form>

          <MenuButton
            label={
              <>
                <Icon type="add" size={12} style={{ height: 'auto' }} />
                <span
                  style={{
                    verticalAlign: 'middle',
                    marginLeft: '4px',
                  }}
                >
                  添加筛选项
                </span>
              </>
            }
            size="small"
            autoWidth={false}
            selectMode="multiple"
            className="no-arrow-down"
            selectedKeys={filterValue}
            style={{ margin: '0 8px 12px 0', border: '1px dashed #d7dbe1', borderRadius: '100px' }}
            onSelect={onFilterSelect}
            onClick={() => {
              setBtnAddPopupVisible((pre) => !pre);
            }}
            visible={btnAddPopupVisible}
            onItemClick={() => {
              setBtnAddPopupVisible(false);
            }}
          >
            {filterOptions?.map((item) => (
              <MenuButton.Item {...item}>{item.label}</MenuButton.Item>
            ))}
          </MenuButton>
        </Box>
        <Button
          className="next-btn-default"
          style={{
            marginRight: '16px',
            marginLeft: '12px',
            border: 'none',
            background: 'transparent',
          }}
          iconSize={12}
          onClick={onDeleteAll}
        >
          <Icon type="close" />
        </Button>
      </Box>
    </div>
  );
};

interface IToolbarProps {
  left?: ReactNode;
  right?: ReactNode;
  filterValue?: string[];
  filterOptions?: IFilterOption[];
  onFilterSelect?: (selectedKeys: any[], item: any, extra: any) => void;
}

const Toolbar = ({ left, right, filterValue, filterOptions, onFilterSelect }: IToolbarProps) => {
  return (
    <Box direction={Axis.horizontal} justify={MainAxisAlignment.spaceBetween} padding={[20, 24]} wrap>
      <Box direction={Axis.horizontal} align={CrossAxisAlignment.center} wrap>
        <div style={{ minHeight: '40px' }} />
        {left}
      </Box>
      <Box direction={Axis.horizontal} justify={MainAxisAlignment.end} align={CrossAxisAlignment.center} wrap>
        {right}
        {filterOptions && (
          <MenuButton
            label={
              <>
                <Icon type="filter" size="small" style={{ marginRight: '4px' }} />
                <span className="next-btn-helper">筛选</span>
              </>
            }
            autoWidth={false}
            selectMode="multiple"
            className="next-btn-default no-border no-arrow-down"
            selectedKeys={filterValue}
            onSelect={onFilterSelect}
            style={{ marginRight: '-12px' }}
          >
            {filterOptions.map((item) => (
              <MenuButton.Item {...item}>{item.label}</MenuButton.Item>
            ))}
          </MenuButton>
        )}
      </Box>
    </Box>
  );
};

export interface ITableSectionProps {
  tableProps: TableProps & {
    summary?: {
      data: object;
    };
  };
  paginationProps?: IPaginationProps;
  field?: Field;
  filterProps?: Omit<IFilterToolbarProps, 'field'>;
  toolbarProps?: Omit<IToolbarProps, 'filterValue' | 'filterOptions' | 'onFilterSelect'>;
  showToolbar?: boolean;
}

interface IFilterOption {
  label: string;
  value: string;
  disabled: boolean | undefined;
  title: string;
  key: string;
}
function TableSection({
  tableProps,
  paginationProps,
  field,
  filterProps,
  toolbarProps,
  showToolbar = true,
}: ITableSectionProps) {
  const tableDataSource = useMemo(() => {
    const result: any[] = tableProps.dataSource ? [...tableProps.dataSource] : [];

    // Summery
    if (tableProps.summary) {
      result.push(tableProps.summary.data);
    }

    return result;
  }, [tableProps.dataSource, tableProps.summary]);

  const [sortState, setSortState] = useState({});
  const tableColumn = useMemo(() => {
    const result: any[] = [];

    // 排序增加样式
    tableProps.columns?.forEach((item) => {
      let { className } = item;
      if (item.sortable) {
        className += ' with-sort';
        if (sortState[item.dataIndex]) {
          className += ` sort-${sortState[item.dataIndex]}`;
        } else {
          className += ' sort-default';
        }
      }
      result.push({
        ...item,
        className,
      });
    });

    return result;
  }, [tableProps.columns, sortState]);

  const onTableSort = usePersistFn((dataIndex: string, order: string) => {
    // STEP: 增加样式
    setSortState((prev) => ({ ...prev, [dataIndex]: order }));

    tableProps.onSort?.(dataIndex, order);
  });

  return (
    <>
      {showToolbar && (
        <Toolbar
          onFilterSelect={filterProps?.onFilterSelect}
          filterValue={filterProps?.filterValue}
          filterOptions={filterProps?.filterOptions}
          {...toolbarProps}
        />
      )}
      <FilterToolbar field={field} {...filterProps} />

      <Table
        className="theme-2"
        isZebra
        sortIcons={{
          desc: <Icon style={{ top: '-3px', left: 0, fontSize: '16px' }} type={'descending'} />,
          asc: <Icon style={{ top: '-3px', left: 0, fontSize: '16px' }} type={'ascending'} />,
        }}
        {...tableProps}
        columns={tableColumn}
        dataSource={tableDataSource}
        onSort={onTableSort}
        rowProps={(record, index) => {
          return tableProps.summary && index === tableDataSource.length - 1
            ? { className: 'next-table-tfoot-row' }
            : undefined;
        }}
      />
      <Footer paginationProps={paginationProps} />
    </>
  );
}

export default TableSection;
