/* eslint-disable @typescript-eslint/indent */
/* eslint-disable max-len */
import { NumberPicker, Select, Button, Table, Balloon, Dialog, Message, Loading, Radio } from '@alifd/next';
import React, { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { IStoreState } from '@/subtree/shared/src/store/User';
import { useMemoizedFn, useRequestV3 } from 'cool-hooks';
import { AccountService } from '../services/Account';
import catchAndShowError from '../libs/catchAndShowError';
import DiscountSection from './DiscountSection';

interface ExpandOfficialAccessibleProps {
  userState: IStoreState;
}

const ExpandOfficialAccessible = ({ userState }: ExpandOfficialAccessibleProps) => {
  const { curYearlyRemainDay, officialNum, records } = userState.userInfo.vipInfo;
  const { unitPrice, maxPrice } = userState.vipPackageInfo;

  // 数量
  const [diffNum, setDiffNum] = useState(1);

  // 订单
  const { runAsync: runOrderAsync, cancel: cancelGetOrder } = useRequestV3(AccountService.GetExpandOrder, {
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
    onError: catchAndShowError,
  });
  const { data, runAsync, loading, mutate } = useRequestV3(AccountService.CreateExpandOrder, {
    debounceWait: 300,
    manual: true,
    onSuccess: ({ orderId }) => {
      runOrderAsync({ orderId });
    },
    onError: catchAndShowError,
  });

  const initData = useMemoizedFn(async ({ code }: { code?: string } = {}) => {
    cancelGetOrder();

    if (diffNum === 0) {
      mutate({
        price: 0,
        orderId: '',
        qrcode: '',
        originPrice: 0,
        yearBillList: [],
      });
      return;
    }
    const res = await runAsync({ num: Math.abs(diffNum), type: diffNum > 0 ? 'expansion' : 'shrink', code });

    return res;
  });
  useEffect(() => {
    initData();
  }, [diffNum, runAsync, officialNum, mutate, cancelGetOrder]);

  // 费用表格
  const [detailExpand, setDetailExpand] = useState(true);
  const feedDataSource = useMemo(() => {
    const discount = data?.price && data?.originPrice ? data.price / data.originPrice : 1;
    const result: Array<{
      title: string;
      remainDays?: number;
      feed: number;
      preFeed?: number;
      resultFeed: number;
    }> = records
      .map((item, itemIdx) => {
        if (itemIdx === 0) {
          const currentYearFeed =
            (unitPrice / 365) * (diffNum > 0 ? curYearlyRemainDay : 365 - curYearlyRemainDay) * diffNum;
          return {
            title: '今年',
            feed: currentYearFeed,
            preFeed: item.price,
          };
        } else {
          return {
            title: `${dayjs(item.startDate).year()}年`,
            feed: unitPrice * diffNum,
            preFeed: item.price,
          };
        }
      })
      .map((item, itemIdx) => ({
        ...item,
        remainDays: itemIdx === 0 ? curYearlyRemainDay : 365,
        resultFeed: discount * item.feed,
        // resultFeed:
        //   diffNum >= 0 ? Math.min((maxPrice * 100 - item.preFeed * 100) / 100, item.feed) : Math.max(item.feed, -0.99),
      }));
    result.push({
      title: '总计',
      feed: result.reduce((prev, next) => prev + next.feed, 0),
      resultFeed: result.reduce((prev, next) => prev + next.resultFeed, 0),
    });

    return result;
  }, [unitPrice, diffNum, curYearlyRemainDay, records, maxPrice, data?.originPrice, data?.price]);

  const [payment, setPayment] = useState('quick');

  return (
    <div>
      <div className="flex flex-col md:flex-row  md:w-[460px]">
        <section className=" flex-shrink-0 md:mr-8  mb-5 md:mb-0">
          <Radio.Group
            shape="button"
            dataSource={[
              { label: '快捷支付', value: 'quick' },
              { label: '对公支付', value: 'corp' },
            ]}
            value={payment}
            onChange={(val: string) => setPayment(val)}
            className="mb-4"
            size="small"
          />

          {payment === 'quick' && (
            <div className="qrcode-container  mx-auto" data-v-55103214="" data-v-3527fb0f="">
              <Loading visible={loading}>
                {data?.qrcode ? (
                  <img src={data.qrcode} alt="" className="w-40 h-40" />
                ) : (
                  <div className="w-40 h-40 text-gray-400 flex items-center justify-center">无需扫码</div>
                )}
              </Loading>
              <span className="top-left" data-v-55103214="" />
              <span className="top-right" data-v-55103214="" />
              <span className="bottom-left" data-v-55103214="" />
              <span className="bottom-right" data-v-55103214="" />
            </div>
          )}

          {payment === 'corp' && (
            <article>
              <div className="qrcode-container  mx-auto" data-v-55103214="" data-v-3527fb0f="">
                <Loading visible={loading}>
                  <img
                    src="https://cps-materialcdn.cpshelp.cn/20230607c3733b76f43f33df0547731fd03e83a092165363b03442f8b7b3.png?h=396&w=396"
                    className="w-40 h-40"
                    alt=""
                    data-v-3527fb0f=""
                  />
                </Loading>
                <span className="top-left" data-v-55103214="" />
                <span className="top-right" data-v-55103214="" />
                <span className="bottom-left" data-v-55103214="" />
                <span className="bottom-right" data-v-55103214="" />
              </div>
              <span className="block text-center text-gray-500 mt-2">请扫码联系客服</span>
              <span className="block text-xs text-gray-500 bg-gray-100/70 px-2 py-2 mt-2 rounded-full text-center ">
                账号ID: {userState.userInfo.accountInfo.id}
              </span>
            </article>
          )}
        </section>

        <div className="flex-grow text-gray-500">
          <div className="">
            <span>扩容数量</span>
            <NumberPicker
              min={1}
              value={diffNum}
              onChange={(curNum) => {
                setDiffNum(curNum);
              }}
              className="block mt-2"
            />
          </div>
          <div className="mt-4">
            <span className="block mb-1">有效期</span>

            <Select
              dataSource={[
                {
                  label: `至会员到期 (${dayjs(userState.userInfo.vipInfo.expireTime).format('YYYY-MM-DD')})`,
                  value: '1',
                },
              ]}
              defaultValue={'1'}
              isPreview
            />
          </div>

          <DiscountSection
            onSubmit={async (code) => {
              const res = await initData({ code });
              return !!res?.orderId;
            }}
          />

          <article className="mt-4">
            <div>
              <span>支付金额</span>
              <div className="flex items-baseline justify-between">
                <b className="text-gray-900 block mt-1">
                  <span className="text-2xl">{data?.price}</span>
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
          </article>

          {data?.price && data.price < 0 ? (
            <article className="mt-4">
              <Button
                type="primary"
                onClick={() => {
                  Message.loading('操作中');
                  AccountService.SubmitShrink({ orderId: data.orderId })
                    .then(() => {
                      Dialog.alert({
                        messageProps: { type: 'success' },
                        title: '退款成功',
                        content: '金额将退款至你的微信支付账号中',
                        onOk: () => {
                          location.reload();
                        },
                        footerActions: ['ok'],
                      });
                    })
                    .catch(catchAndShowError)
                    .finally(() => Message.hide());
                }}
              >
                提交退款
              </Button>
              <div className="bg-gray-100 text-gray-500 p-2 rounded-md mt-2">微信支付需收取0.6%的手续费</div>
            </article>
          ) : (
            ''
          )}
        </div>
      </div>

      {detailExpand && (
        <div className="border border-gray-200 my-2 rounded-md">
          <Table dataSource={feedDataSource} size="small">
            <Table.Column title="年度" dataIndex="title" />
            <Table.Column title="剩余天数" dataIndex="remainDays" />
            {/* <Table.Column title="已付年费" dataIndex="preFeed" /> */}
            <Table.Column
              title={
                <Balloon.Tooltip
                  align="t"
                  trigger={
                    <div className="cursor-pointer">
                      应付金额
                      <i className="inline-block align-middle i-ic-round-info text-gray-300 ml-0.5" />
                    </div>
                  }
                >
                  (单公众号年费 / 365) * 剩余天数 * 数量
                </Balloon.Tooltip>
              }
              dataIndex="feed"
              cell={(val) => (val ? parseInt(String(Number(val) * 100), 10) / 100 : '')}
            />

            <Table.Column
              title={'实付金额'}
              dataIndex="resultFeed"
              cell={(val) => (val ? parseInt(String(Number(val) * 100), 10) / 100 : '')}
            />

            {/* <Table.Column
              title={
                <Balloon.Tooltip
                  align="t"
                  trigger={
                    <div className="cursor-pointer">
                      预估费用
                      <i className="inline-block align-middle i-ic-round-info text-gray-300 ml-0.5" />
                    </div>
                  }
                >
                  年度封顶{maxPrice}元
                </Balloon.Tooltip>
              }
              dataIndex="resultFeed"
              cell={(val) => parseInt(String(Number(val) * 100), 10) / 100}
            /> */}
          </Table>
        </div>
      )}
    </div>
  );
};

export const openExpandOfficialAccessiblePopup = (props: ExpandOfficialAccessibleProps) => {
  return Dialog.show({
    title: '可接入公众号数量扩容',
    footer: false,
    width: 520,
    v2: true,
    content: <ExpandOfficialAccessible {...props} />,
  });
};

export default ExpandOfficialAccessible;
