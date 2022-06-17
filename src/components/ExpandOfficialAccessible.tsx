/* eslint-disable max-len */
import { NumberPicker, Select, Button, Table, Balloon, Dialog, Message, Loading } from '@alifd/next';
import React, { useEffect, useMemo, useState } from 'react';
import OfficialAccessible from './OfficialAccessible';
import dayjs from 'dayjs';
import { IStoreState } from '@/subtree/shared/src/store/User';
import { useRequestV3 } from 'cool-hooks';
import { AccountService } from '../services/Account';

interface ExpandOfficialAccessibleProps {
  count: number;
  maxCount: number;
  userState: IStoreState;
}

const ExpandOfficialAccessible = ({ count, maxCount, userState }: ExpandOfficialAccessibleProps) => {
  const [num, setNum] = useState(1);
  const { expireTime, curYearlyFeed, curYearlyRemainDay } = userState.userInfo.vipInfo;
  const { unitPrice, maxPrice } = userState.vipPackageInfo;
  const preFeed = curYearlyFeed;
  const periodNum = Math.ceil((expireTime - +new Date()) / 86400000 / 365) - 1;
  const currentYearFeed = useMemo(
    () => (unitPrice / 365) * curYearlyRemainDay * num,
    [curYearlyRemainDay, num, unitPrice],
  );

  const feedDataSource = useMemo(() => {
    const result: Array<{
      title: string;
      feed?: number;
      preFeed?: number;
      resultFeed: number;
    }> = [
      {
        title: `今年(${curYearlyRemainDay}天)`,
        // feed: Math.floor(unitPrice * num - (unitPrice / 365) * dayPass * num),
        feed: currentYearFeed,
      },
      ...new Array(periodNum).fill('').map((item, index) => ({
        title: `${dayjs().year() + index}年(365天)`,
        feed: unitPrice * num,
      })),
    ].map((item) => ({ ...item, preFeed, resultFeed: Math.min((maxPrice * 100 - preFeed * 100) / 100, item.feed) }));
    result.push({
      title: '总计',
      resultFeed: result.reduce((prev, next) => prev + next.resultFeed, 0),
    });

    return result;
  }, [curYearlyRemainDay, currentYearFeed, maxPrice, num, periodNum, preFeed, unitPrice]);
  // const totalFeed = useMemo(() => feedDataSource[feedDataSource.length - 1].resultFeed, [feedDataSource]);

  const [detailExpand, setDetailExpand] = useState(false);

  const { runAsync: runOrderAsync } = useRequestV3(AccountService.GetExpandOrder, {
    pollingInterval: 3000,
    manual: true,
    onSuccess: ({ ok }) => {
      if (ok) {
        Message.success('支付成功');
        setTimeout(() => {
          location.reload();
        }, 1200);
      }
    },
  });
  const { data, runAsync, loading } = useRequestV3(AccountService.CreateExpandOrder, {
    debounceWait: 300,
    manual: true,
    onSuccess: ({ orderId }) => {
      runOrderAsync({ orderId });
    },
  });

  const totalFeed = useMemo(() => data?.price, [data?.price]);

  useEffect(() => {
    runAsync({ num: Math.ceil(num) });
  }, [num, runAsync]);

  return (
    <div>
      <div
        className="rounded-md py-4 flex justify-between px-4 bg-cover"
        style={{
          backgroundImage: 'url(https://st-gdx.dancf.com/gaodingx/4449/configs/activity/20220420-144858-b557.png)',
        }}
      >
        {/* <div>
            <span className=" text-gray-800 text-opacity-50 block">会员有效期</span>
            <span className="block mt-0.5 text-gray-800">{dayjs().format('YYYY-MM-DD')}</span>
          </div> */}
        <OfficialAccessible count={count} maxCount={maxCount} showBtn={false} className="w-32" />
      </div>

      <div className="flex flex-col md:flex-row w-[300px] md:w-[380px] mt-6">
        <div className="qrcode-container md:mr-6 mb-5 md:mb-0 mx-auto" data-v-55103214="" data-v-3527fb0f="">
          <Loading visible={loading}>
            <img src={data?.qrcode} alt="" className="w-36 h-36" />
          </Loading>
          <span className="top-left" data-v-55103214="" />
          <span className="top-right" data-v-55103214="" />
          <span className="bottom-left" data-v-55103214="" />
          <span className="bottom-right" data-v-55103214="" />
        </div>
        <div className="flex-grow text-gray-500">
          {/* <div className="flex gap-6"> */}
          <div className="">
            <span>扩充数量</span>
            <NumberPicker defaultValue={1} min={1} onChange={setNum} className="block mt-2" />
          </div>
          <div className="mt-4">
            <span className="block mb-1">有效期</span>

            <Select
              dataSource={[{ label: `至会员到期 (${dayjs().format('YYYY-MM-DD')})`, value: '1' }]}
              defaultValue={'1'}
              isPreview
              // renderPreview={(val: { label: string }) => <div className=" leading-10 mt-1.5">{val.label}</div>}
            />
          </div>
          {/* </div> */}

          <div className="mt-4">
            <div>
              <span>应付金额</span>
              <div className="flex items-baseline justify-between">
                <b className="text-gray-900 block mt-1">
                  <span className="text-2xl">{totalFeed}</span>
                  <span> 元</span>
                </b>
                <Button
                  size="small"
                  text
                  type="primary"
                  className="mt-1"
                  onClick={() => setDetailExpand((prev) => !prev)}
                >
                  详情
                </Button>
              </div>
            </div>
            {/* <div>
                <Message type="notice" className="mt-2">
                  有效期至
                  <br />
                  {dayjs().format('')}
                </Message>
              </div> */}
          </div>
        </div>
      </div>

      {detailExpand && (
        <div className="border border-gray-200 my-2 rounded-md">
          <Table dataSource={feedDataSource}>
            <Table.Column title="年度/剩余天数" dataIndex="title" />
            <Table.Column title="已付年费" dataIndex="preFeed" />
            <Table.Column
              title={
                <Balloon.Tooltip
                  align="t"
                  trigger={
                    <div className="cursor-pointer">
                      应收费用
                      <i className="inline-block align-middle i-ic-round-info text-gray-300 ml-0.5" />
                    </div>
                  }
                >
                  (单公众号年费 / 365) * (剩余天数) * 数量
                </Balloon.Tooltip>
              }
              dataIndex="feed"
              cell={(val) => (val ? parseInt(String(Number(val) * 100), 10) / 100 : '')}
            />

            <Table.Column
              title={
                <Balloon.Tooltip
                  align="t"
                  trigger={
                    <div className="cursor-pointer">
                      实收费用
                      <i className="inline-block align-middle i-ic-round-info text-gray-300 ml-0.5" />
                    </div>
                  }
                >
                  年度封顶{maxPrice}元
                </Balloon.Tooltip>
              }
              dataIndex="resultFeed"
              cell={(val) => parseInt(String(Number(val) * 100), 10) / 100}
            />
          </Table>
        </div>
      )}
    </div>
  );
};

export const openExpandOfficialAccessiblePopup = (props: ExpandOfficialAccessibleProps) => {
  return Dialog.show({
    title: '公众号可接入数量扩容',
    footer: false,
    content: <ExpandOfficialAccessible {...props} />,
  });
};

export default ExpandOfficialAccessible;
