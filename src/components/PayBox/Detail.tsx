import { Table } from '@douyinfe/semi-ui';
import { useState } from 'react';
import { IDetailRecord } from './interface';

type IRecord = IDetailRecord;

export default ({ dataSource, defaultFold }: { dataSource: IRecord[]; defaultFold?: boolean }) => {
  const [fold, setFold] = useState(defaultFold ?? true);
  return (
    <div className=" mt-2 -mb-2 ">
      <header
        className="py-2 px-6 bg-gradient-to-t from-white to-gray-50/70 flex items-center justify-between cursor-pointer"
        onClick={() => {
          setFold((prev) => !prev);
        }}
      >
        <b className="text-gray-700 text-sm">明细</b>
        <div className="flex items-center text-gray-400 scale-90 origin-right">
          {fold ? '展开' : '折叠'}
          <i className="ic-round md-unfold_more cursor-pointer text-sm -mt-0.5" />
        </div>
      </header>
      {!fold && (
        <div className="mx-3  mt-0.5 pb-2 bg-white ">
          <div className="border-t border-gray-100 mx-3" />
          <Table<IRecord> dataSource={dataSource} pagination={false} className="table-border-none" size="small">
            <Table.Column
              title="名称"
              dataIndex="name"
              className="text-xs text-gray-600"
              cell={(val: string, index: number, record: IRecord) => {
                if (record.isTotal) {
                  return <b>{val}</b>;
                }
                return val;
              }}
            />
            <Table.Column
              title="价格"
              dataIndex="price"
              align="right"
              className="text-xs text-gray-600"
              cell={(val: IRecord['price']) => (val ? `￥${val}` : '')}
            />
            <Table.Column
              title="时长"
              dataIndex="duration"
              align="right"
              className="text-xs text-gray-600"
              cell={(val: IRecord['duration']) => (val ? `${val}` : '')}
            />
            <Table.Column title="数量" dataIndex="num" align="right" className="text-xs" />
            <Table.Column
              title="应付"
              dataIndex="pay"
              align="right"
              className="text-xs text-gray-600"
              cell={(val: IRecord['pay'], index: number, record: IRecord) => {
                if (!val) return '';
                if (record.isTotal) {
                  return <b>￥{val}</b>;
                }
                return <>￥{val}</>;
              }}
            />
            <Table.Column
              title="实付"
              dataIndex="actualPay"
              align="right"
              className="text-xs text-gray-600"
              cell={(val: IRecord['actualPay'], index: number, record: IRecord) => {
                if (!val) return '';
                if (record.isTotal) {
                  return <b>￥{val}</b>;
                }
                return <>￥{val}</>;
              }}
            />
          </Table>
        </div>
      )}
    </div>
  );
};
