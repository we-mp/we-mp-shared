/* eslint-disable @typescript-eslint/indent */
/* eslint-disable max-len */
import { Button, Loading, Message, NumberPicker } from '@alifd/next';
import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { EUserVipStatus } from '../../models/User';
import { IStoreState } from '../../store/User';
import { useRequestV3 } from 'cool-hooks';
import { AccountService } from '../../services/Account';
import services from '@/services';

const Features = [
  {
    icon: 'i-ic-round-data-exploration',
    label: '数据统计分析',
  },
  {
    icon: 'i-ic-round-quickreply',
    label: '自动回复配置',
  },
  {
    icon: 'i-ic-round-comment-bank',
    label: '自定义菜单配置',
  },
  {
    icon: 'i-ic-round-flag',
    label: '粉丝统计与打标',
  },
  {
    icon: 'i-ic-round-qr-code-scanner',
    label: '渠道二维码、活码',
  },
  {
    icon: 'i-ic-round-send',
    label: '智能消息推送',
  },
  {
    icon: 'i-ic-round-account-circle',
    label: '子账号管理',
  },
];

export default ({ userState }: { userState: IStoreState }) => {
  const { expireTime, status } = userState.userInfo.vipInfo;

  // 会员状态
  const isUpgrade = useMemo(() => status === EUserVipStatus.NORMAL, [status]);
  const isRenew = useMemo(() => expireTime > +new Date(), [expireTime]);

  // 套餐
  const numPackage = useMemo(
    () => [
      { label: '1个', num: 1 },
      { label: '10个', num: 10 },
      {
        label: '不限',
        num: 10000,
        tip: `仅需${userState.vipPackageInfo.maxPrice}元`,
      },

      { label: '自定义' },
    ],
    [userState.vipPackageInfo.maxPrice],
  );
  const [numActive, setNumActive] = useState(0);

  // 数量
  const isCustom = useMemo(() => numActive === numPackage.length - 1, [numActive, numPackage.length]);
  const [customNum, setCustomNum] = useState(1);
  const num = useMemo(
    () => (isCustom ? customNum : Number(numPackage[numActive].num)),
    [customNum, isCustom, numActive, numPackage],
  );
  const payOriginPrice = useMemo(
    () => num * userState.vipPackageInfo.unitPrice,
    [num, userState.vipPackageInfo.unitPrice],
  );

  // 订单
  const { runAsync: runOrderAsync } = useRequestV3(AccountService.GetUpgradeOrder, {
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
  const { data, runAsync, loading } = useRequestV3(AccountService.CreateUpgradeOrder, {
    debounceWait: 300,
    manual: true,
    onSuccess: ({ orderId }) => {
      runOrderAsync({ orderId });
    },
  });
  useEffect(() => {
    runAsync({ num: Math.ceil(num) });
  }, [num, runAsync]);

  // 金额
  const payPrice = useMemo(() => data?.price || 0, [data?.price]);

  // 续费
  useEffect(() => {
    if (!isRenew) return;
    setNumActive(numPackage.length - 1);
    setCustomNum(userState.userInfo.vipInfo.officialNum);
  }, [isRenew, numPackage.length, userState.userInfo.vipInfo.officialNum]);

  // 升级
  const { data: officialAccountList, runAsync: runOfficialAccountList } = useRequestV3(
    services.officialAccount.getList,
    {
      manual: true,
      onSuccess: (res) => {
        if (res.data.total) {
          setNumActive(numPackage.length - 1);
          setCustomNum(res.data.total);
        }
      },
    },
  );
  const userOfficialNum = useMemo(() => officialAccountList?.data.total || 0, [officialAccountList?.data.total]);
  useEffect(() => {
    if (!isUpgrade) return;
    runOfficialAccountList();
  }, [isUpgrade, numPackage, runOfficialAccountList, userOfficialNum]);

  return (
    <div className="md:w-[824px]! ">
      <header
        className="py-4 px-6 text-white flex items-center justify-between"
        style={{
          background:
            'url(https://st-gdx.dancf.com/gaodingx/4449/configs/activity/20220414-141644-c06a.png) no-repeat right bottom,linear-gradient(270deg,#303346,#3b3d53),#eaedf0',
        }}
      >
        <div className="flex items-center">
          <img
            className="block w-12 h-12 rounded-full mr-3"
            src={userState.userInfo.headImgUrl}
            referrerPolicy="no-referrer"
          />
          <div>
            <span className="text-sm block">{userState.userInfo.nickname}</span>
            <b className="opacity-50 block mt-0.5">
              {userState.userInfo.vipInfo.status === EUserVipStatus.NORMAL
                ? '您当前未开通会员'
                : `${dayjs(userState.userInfo.vipInfo.expireTime).format('YYYY/MM/DD')} 到期`}
            </b>
          </div>
        </div>
        <div className="pr-7">
          <div className="border border-white rounded-md px-3 py-2 border-opacity-20 text-white text-opacity-50 cursor-pointer text-xs scale-90">
            联系客服
          </div>
        </div>
      </header>
      <div className="flex bg-gray-50 flex-col md:flex-row!">
        <div className="p-6 flex-shrink-0 bg-white">
          <b className="text-sm text-gray-800 mb-3 block">会员专属权益</b>
          <ul className=" leading-8 text-gray-500">
            {Features.map((item) => (
              <li key={item.label} className="flex items-center gap-2">
                <i className={`${item.icon} block text-base text-gray-300`} />
                {item.label}
              </li>
            ))}
          </ul>
          <Button
            size="small"
            className="mt-9"
            onClick={() => {
              window.open('/vip/intro');
            }}
          >
            <span className="text-gray-500">
              会员版本对比 <i className="inline-block i-ic-round-keyboard-arrow-right align-middle" />
            </span>
          </Button>
        </div>
        <div className="p-6 flex-grow">
          <section className="rounded-md border border-gray-200 bg-white text-sm overflow-hidden">
            <div className="flex p-6 flex-col md:flex-row! items-center">
              <div className="qrcode-container md:mr-7!  mb-5 md:mb-0! mx-auto" data-v-55103214="" data-v-3527fb0f="">
                <Loading visible={loading}>
                  <img src={data?.qrcode} alt="" data-v-3527fb0f="" />
                </Loading>
                <span className="top-left" data-v-55103214="" />
                <span className="top-right" data-v-55103214="" />
                <span className="bottom-left" data-v-55103214="" />
                <span className="bottom-right" data-v-55103214="" />
              </div>
              <div className="flex-grow">
                <article className="">
                  <b className="text-gray-800 mr-4 flex-shrink-0 block">公众号数</b>
                  {isRenew ? (
                    <span className="text-base mt-1 block text-gray-900">{userState.userInfo.vipInfo.officialNum}</span>
                  ) : (
                    <ul className="w-full grid grid-cols-1 md:grid-cols-3! gap-2 mt-2">
                      {numPackage.map((item, itemIdx) => (
                        <li
                          key={item.label}
                          className={`rounded-md  py-2 w-full flex items-center relative cursor-pointer ${
                            itemIdx === numActive
                              ? ' border-indigo-500 border-2 text-indigo-600'
                              : 'border  border-gray-200'
                          }`}
                          onClick={() => {
                            if (item.num && item.num < userOfficialNum) {
                              Message.notice('所选数量小于已接入公众号数量，请先解绑');
                              return;
                            }
                            setNumActive(itemIdx);
                          }}
                        >
                          <div className="flex-grow text-center text-xs">{item.label}</div>
                          {item.tip && (
                            <span
                              className=" absolute -right-3 -top-4 scale-90 bg-red-500 font-bold text-xs text-white px-2 py-1 rounded-full rounded-bl-none"
                              style={{
                                color: 'rgb(135, 71, 7)',
                                background: 'rgb(255, 214, 133)',
                              }}
                            >
                              {item.tip}
                            </span>
                          )}
                        </li>
                      ))}
                      {isCustom && (
                        <li>
                          <NumberPicker
                            value={customNum}
                            min={1}
                            onChange={(curNum) => {
                              if (curNum < userOfficialNum) {
                                Message.notice('所选数量小于已接入公众号数量，请先解绑');
                                return;
                              }
                              setCustomNum(curNum);
                            }}
                            className="w-full! block"
                          />
                        </li>
                      )}
                    </ul>
                  )}

                  {/* {isUpgrade && customNum > Number(officialAccountList?.data.total) && (
                    <Message type="notice" className="mt-3">
                      所选数量超出已接入公众号数量，请先解绑{Number(officialAccountList?.data.total) - customNum}
                      个公众号
                    </Message>
                  )} */}
                </article>

                <article className=" mt-6">
                  <b className="text-gray-800 mr-4">应付金额</b>
                  <div className="mt-2">
                    <div>
                      <b className="text-gray-900">
                        <span className="text-4xl font-extrabold">{payPrice}</span>
                        <span> 元 / 年</span>
                      </b>
                      {isCustom && payOriginPrice !== payPrice && (
                        <span className="ml-3 text-gray-400 line-through">原价{payOriginPrice}</span>
                      )}
                    </div>
                    {isCustom && payOriginPrice !== payPrice ? (
                      <span className="block mt-1 text-red-500">已优惠 {payOriginPrice - payPrice}</span>
                    ) : (
                      <span className="block mt-1 text-red-500">
                        封顶上限 {userState.vipPackageInfo.maxPrice}元，超值良心价
                      </span>
                    )}
                  </div>
                </article>
              </div>
            </div>
            <footer className="bg-gray-50 px-6 py-4 text-xs text-gray-400">请使用微信扫码支付</footer>
          </section>
        </div>
      </div>
    </div>
  );
};
