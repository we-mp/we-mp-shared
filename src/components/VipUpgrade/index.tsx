/* eslint-disable @typescript-eslint/indent */
/* eslint-disable max-len */
import { Button, Loading, Message, NumberPicker } from '@alifd/next';
import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { EUserVipStatus, VipType } from '../../models/User';
import { IStoreState } from '../../store/User';
import { useMemoizedFn, useRequestV3 } from 'cool-hooks';
import { AccountService } from '../../services/Account';
import services from '@/services';
import catchAndShowError from '../../libs/catchAndShowError';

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

const Aside = () => {
  return (
    <aside className="p-6 flex-shrink-0 bg-white">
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
    </aside>
  );
};

const Header = ({ userState }: { userState: IStoreState }) => {
  const { expireTime, status } = userState.userInfo.vipInfo;

  return (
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
            {status === EUserVipStatus.VIP ? `${dayjs(expireTime).format('YYYY/MM/DD')} 到期` : '您当前未开通会员'}
          </b>
        </div>
      </div>
      <div className="pr-7">
        <div className="border border-white rounded-md px-3 py-2 border-opacity-20 text-white text-opacity-50 cursor-pointer text-xs scale-90">
          联系客服
        </div>
      </div>
    </header>
  );
};

// 套餐
const numPackage = [
  { label: '1个', num: 1 },
  { label: '10个', num: 10 },
  {
    label: '50个',
    num: 50,
  },
  { label: '自定义' },
];

const Vip2Container = ({ userState }: { userState: IStoreState }) => {
  const { status, isExperience, officialNum, type: vipType } = userState.userInfo.vipInfo;

  // 公众号
  const { data: officialAccountList } = useRequestV3(services.officialAccount.getList, {
    onSuccess: (res) => {
      if (!res.data.total) return;

      // CONDI: 如果已有绑定公众号 => 设置默认为自定义
      if (officialNum || res.data.total) {
        setNumActive(numPackage.length - 1);
      }

      // CONDI: 如果已绑定数量大于1
      if (res.data.total > 1) {
        if (isUpgrade) {
          // CONDI: 如果是升级 => 设置为当前已绑定的
          setCustomNum(res.data.total);
        } else {
          // CONDI: 设置为已购买的
          setCustomNum(officialNum);
        }
      }
    },
    onError: catchAndShowError,
  });
  const userOfficialNum = useMemo(() => officialAccountList?.data.total || 0, [officialAccountList?.data.total]);

  // 会员状态
  const isUpgrade = useMemo(
    () => status === EUserVipStatus.NORMAL || isExperience || status === EUserVipStatus.EXPIRED,
    [status, isExperience],
  ); // 会员过期 || 不是会员 || 体验会员 = 需要升级
  // const isRenew = useMemo(() => expireTime > +new Date(), [expireTime]);

  const [numActive, setNumActive] = useState(0);

  // 数量
  const isCustom = useMemo(() => numActive === numPackage.length - 1, [numActive]);
  const [customNum, setCustomNum] = useState(1);
  const num = useMemo(
    () => (isCustom ? customNum : Number(numPackage[numActive].num)),
    [customNum, isCustom, numActive],
  );

  // const payOriginPrice = useMemo(
  //   () => num * userState.vipPackageInfo.unitPrice,
  //   [num, userState.vipPackageInfo.unitPrice],
  // );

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
    onError: catchAndShowError,
  });
  const { data, runAsync, loading } = useRequestV3(AccountService.CreateUpgradeOrder, {
    debounceWait: 300,
    manual: true,
    onSuccess: ({ orderId }) => {
      runOrderAsync({ orderId });
    },
    onError: catchAndShowError,
  });

  // 金额
  const payPrice = useMemo(() => data?.price || 0, [data?.price]);

  // 续费
  // useEffect(() => {
  //   if (!isRenew || isUpgrade) return;
  //   setNumActive(numPackage.length - 1);
  //   setCustomNum(officialNum);
  // }, [isRenew, officialNum, isUpgrade]);

  const vipLevelList = useMemo(
    () => [
      {
        label: '黄金版',
        value: VipType.FORMAL,
      },
      {
        label: '铂金版',
        value: VipType.ADVANCED,
        tip: `仅需${userState.vipPackageInfo.maxPrice}元`,
      },
    ],
    [userState.vipPackageInfo.maxPrice],
  );
  const [vipLevel, setVipLevel] = useState<VipType>(vipType === VipType.ADVANCED ? VipType.ADVANCED : VipType.FORMAL);

  useEffect(() => {
    // let type: 'renew' | 'upgrade' = 'upgrade';
    // if (status === EUserVipStatus.VIP && vipType !== VipType.EXPERIENCE) {
    //   type = 'renew';
    // }

    runAsync({ num, type: isUpgrade ? 'upgrade' : 'renew', userType: vipLevel });
  }, [isUpgrade, num, runAsync, vipLevel]);

  const isAllowChoose = useMemoizedFn((curNum: number) => {
    if (curNum < userOfficialNum) {
      Message.notice('所选数量小于已接入公众号数量，请先解绑');
      return false;
    }
    // CONDI: 如果是续费 => 不能小于已购买数量
    if (!isUpgrade && curNum < officialNum) {
      Message.notice('所选数量不可小于已购买数量');
      return false;
    }
    return true;
  });

  const OfficialNumChoose = (
    <article className="mt-6">
      <b className="text-gray-800 mr-4 flex-shrink-0 block">公众号数</b>

      <ul className="w-full grid grid-cols-1 md:grid-cols-3! gap-2 mt-2">
        {vipLevel === VipType.ADVANCED ? (
          <p className="text-gray-900 text-sm">无限</p>
        ) : (
          <>
            {numPackage.map((item, itemIdx) => (
              <li
                key={item.label}
                className={`rounded-md  py-2 w-full flex items-center relative cursor-pointer ${
                  itemIdx === numActive ? ' border-indigo-500 border-2 text-indigo-600' : 'border  border-gray-200'
                }`}
                onClick={() => {
                  if (item.num && !isAllowChoose(item.num)) return;
                  setNumActive(itemIdx);
                }}
              >
                <div className="flex-grow text-center text-xs">{item.label}</div>
                {/* {item.tip && (
    <span
      className=" absolute -right-3 -top-4 scale-90 bg-red-500 font-bold text-xs text-white px-2 py-1 rounded-full rounded-bl-none"
      style={{
        color: 'rgb(135, 71, 7)',
        background: 'rgb(255, 214, 133)',
      }}
    >
      {item.tip}
    </span>
  )} */}
              </li>
            ))}
            {isCustom && (
              <li>
                <NumberPicker
                  value={customNum}
                  min={1}
                  onChange={(curNum) => {
                    if (!isAllowChoose(curNum)) return;
                    setCustomNum(curNum);
                  }}
                  className="w-full! block"
                />
              </li>
            )}
          </>
        )}
      </ul>
    </article>
  );
  return (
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
      <div className="flex-grow w-full">
        <article className="">
          <b className="text-gray-800 mr-4 flex-shrink-0 block">会员版本</b>
          <ul
            className={'w-full grid grid-cols-2 md:grid-cols-3! gap-2 mt-2 '}
            title={isUpgrade ? '' : '会员期间无法调整版本'}
          >
            {vipLevelList.map((item) => (
              <li
                key={item.label}
                className={`rounded-md  py-2 w-full flex items-center relative  ${
                  vipLevel === item.value ? ' border-indigo-500 border-2 text-indigo-600' : 'border  border-gray-200'
                } ${isUpgrade ? 'cursor-pointer' : 'opacity-30 cursor-not-allowed'}`}
                onClick={() => {
                  if (isUpgrade) {
                    setVipLevel(item.value);
                  }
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
          </ul>
        </article>

        {OfficialNumChoose}

        <article className=" mt-6">
          <b className="text-gray-800 mr-4">应付金额</b>
          <div className="mt-2">
            <div>
              <b className="text-gray-900">
                <span className="text-4xl font-extrabold">{payPrice}</span>
                <span> 元 / 年</span>
              </b>
              {/* {isCustom && payOriginPrice !== payPrice && (
        <span className="ml-3 text-gray-400 line-through">原价{payOriginPrice}</span>
      )} */}
            </div>
            {/* {isCustom && payOriginPrice !== payPrice ? (
      <span className="block mt-1 text-red-500">已优惠 {payOriginPrice - payPrice}</span>
    ) : (
      <span className="block mt-1 text-red-500">
        封顶上限 {userState.vipPackageInfo.maxPrice}元，超值良心价
      </span>
    )} */}
          </div>
        </article>
      </div>
    </div>
  );
};

export const VipFeatures = Features;
export default ({ userState }: { userState: IStoreState }) => {
  return (
    <div className="md:w-[824px]! ">
      <Header userState={userState} />
      <div className="flex flex-col md:flex-row!">
        <Aside />
        <div className="p-6 flex-grow">
          {/* <header
            style={{
              marginBottom: '-1px',
            }}
          >
            <ul className="flex">
              {.map((item, itemIdx) => (
                <li
                  key={item.label}
                  className={` cursor-pointer text-base relative px-10 py-2 border border-gray-200 rounded-t-lg ${
                    item.value === vipLevel ? 'bg-white text-gray-900 font-bold border-b-white' : 'bg-gray-50'
                  }`}
                  style={{
                    marginLeft: itemIdx === 0 ? '' : '-1px',
                  }}
                  onClick={() => {
                    setVipLevel(item.value);
                  }}
                >
                  {item.label}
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
            </ul>
          </header> */}
          <section className="rounded-md border border-gray-200 bg-white text-sm overflow-hidden shadow-xl shadow-gray-200">
            <Vip2Container userState={userState} />
            <footer className="bg-gray-50 px-6 py-4 text-xs text-gray-400">请使用微信扫码支付</footer>
          </section>
        </div>
      </div>
    </div>
  );
};
