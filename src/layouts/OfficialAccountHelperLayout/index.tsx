import React, { PropsWithChildren, useEffect, useState } from 'react';

import { event } from '@ice/stark-data';
import queryString from 'querystring';

import officialAccountStore from '@/subtree/shared/src/store/OfficialAccount';

import styles from './index.module.scss';
import { findNavIdx, INavItem } from '../BasicLayout/navConfig';
import { Icon } from '@alifd/next';
import { appHistory } from '@ice/stark';

interface Props {
  nav: INavItem;
  navList: INavItem[];
  pathname: string;
}

function onItemTap(id: number, pathname: string) {
  event.emit('history', {
    method: 'push',
    // path: `/menu/setting?id=${id}`,
    path: `?id=${id}`,
  });

  // // console.log(id, pathname);
  // if (pathname.indexOf('/menu/setting') === 0) {
  //   event.emit('history', {
  //     method: 'push',
  //     // path: `/menu/setting?id=${id}`,
  //     path: `?id=${id}`,
  //   });
  //   // appHistory.push(`/menu/setting?id=${id}`);
  // }
}

const Nav = ({ pathname, activeId }: { pathname: string; activeId: number }) => {
  // const officialAccountState = officialAccountStore.useState();
  // TODO
  // const officialAccountState = {
  //   page: 0,
  //   pageSize: 100,
  //   total: 16,
  //   last: true,
  //   list: [
  //     {
  //       id: 1,
  //       nickname: '外卖精选券',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/3BZicNWLOvYjUeyQPaeqK3VpE7oNH9MsVqfNnc71yBCnoBjo8eLMjARFOkjLugQFYFuLfnichFJQx2yv6GvibPSyXrEuVfgLy38/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_149607a91eee',
  //       principalName: '厦门酷班科技有限公司',
  //       alias: 'eat0087',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/mmbiz_jpg/8DWBZuTToJgILpL2k7u9CToT938cgN8VOfztVicjJW7GLlBXjypeM41JX8nKMZtoLXrVMhCKGibDLkOqNSPyeuHg/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wx90d25f9981d04b53',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968300000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 2,
  //       nickname: '外卖神器券',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/onicPMH2Bh1022icjecqqEkVJKzsnZ03QZ2PnMIleR8JSLSV8SH1RdngcgqvOibxaBw1cEowmmpJTpFSXqTAayNE0Im3Ja0icnt6/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_f037e2633d35',
  //       principalName: '厦门酷班科技有限公司',
  //       alias: '',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/sz_mmbiz_jpg/BPonoCcGDGSsDzFG1XCbpzkYfkt3BmAN9XjNyaczibZVUJcjrMfyh8eo1VLkicI2t5allHsQc67rl0CmmnmUqmKA/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 24, 33, 54, 66],
  //       appID: 'wxeec35dabfe559ba3',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968600000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 3,
  //       nickname: '外卖优惠券服务',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/XFJ8HdGGwGCn120pQWvwwmVA9BxxV0pUu9cozdBtsWYGf86tqAZdln9PGL4VZKZ7ibHpsQVe7fqb2Fum7pxnnHdiaPdA8iavnny/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 3,
  //       userName: 'gh_f754790607f4',
  //       principalName: '厦门酷班科技有限公司',
  //       alias: '',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/mmbiz_jpg/p6T5LyJebepLyluloTAdXyK3xXdBN0ljo4I2p0yd0Ctib451FGyQeeV8MnIHwfFnGibZKTNWR1ZjqPDQZxcSV1vQ/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wxb1defbc5ddfd4ceb',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968601000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 4,
  //       nickname: '免费外卖券',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/XFJ8HdGGwGCn120pQWvwwqjGpGrmpXfkMLG9To0ib30WsmWiclcfhcAz2FlMafMkUBVtH8bJ3ticbgL0W4ibEjaQZQ63ibRpP5Xn2/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 3,
  //       userName: 'gh_8c77ed123fef',
  //       principalName: '厦门酷班科技有限公司',
  //       alias: '',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/mmbiz_jpg/hlMcs7j0CfvLKicWgwAUVPOBueIZnC8SiaoQGhkhtO8jKwghrkt60ZNy4jkDX6tdib1ibUE24XrSWU6Vqak86WKHUQ/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wx838e7216951ac18a',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968601000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 5,
  //       nickname: '干饭小助手',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/onicPMH2Bh1022icjecqqEkVcoo2TpvddaIWk46g8NE1jMpmicBNOOYVA9CZpk8Jvl2vQ3TibrfYhnDVGibF9U1VUTfxB7rWpcFmu/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_ce04432da0ea',
  //       principalName: '厦门酷班科技有限公司',
  //       alias: 'eat0089',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/mmbiz_jpg/zuDpqsrcY1X475ygEdh58koFzgmLILlm8YCsdEhaXNwElrXSlAVYRTNWiaPicsDpmQ1wgboic09rg50uwsCydgo7g/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wxfeea8a9cdd0e9b5b',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968602000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 6,
  //       nickname: '外卖百宝袋',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/DrYaZ026eRhBYZo4RubHr4N1HIHk28fnm2M5AygSfaIF7fFwMSesK4jlM8Ric4U4Jcv4kb03kxuwzoKTm1oTc94n5ezeWfdDA/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_7831bd953977',
  //       principalName: '厦门酷班科技有限公司',
  //       alias: 'eat979',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/mmbiz_jpg/lI79l0XtVStWh6tKnyFIyOU4Uty05RO7dKqu5UCr2Mkh7fYQyh7OvvbmI7sqhGUrxiafOZh9ECjkiaJ4W28eZJNw/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wx35b00987c7e5b081',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968602000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 7,
  //       nickname: '外卖神奇券',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/DrYaZ026eRhBYZo4RubHr7DzUAntpUiceLbB2Zenxmy02thhUTKDo1l6icvOsJZODNPN7SYBn9qibOJXaNR4UAPohibbNialwBQMP/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_86a906703738',
  //       principalName: '厦门酷班科技有限公司',
  //       alias: 'cet0085',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/mmbiz_jpg/xkNnhJY1WMJXFmvzQHAE63CNtUBhRLiaujMr8pzFlWnWUeQwmK00Dj6pK5WHicKaw9lvE8JyCYhZibB5MmcLbJzLg/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wx32a8e85b26b651bb',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968603000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 8,
  //       nickname: '外卖超大券',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/iamuSUibIvBYLwlkF9a2Zakd6O13laxJrWoT5tKtnPAxVVby4Mpicf86PzrUGichCBtzWmiczwSU9yVn6fu6B9NycKztiaeTUCqY93/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_0bf9b9545f5a',
  //       principalName: '厦门酷班科技有限公司',
  //       alias: 'cet0087',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/mmbiz_jpg/OZ0UzBYOF44nmEPcq5js5JoicssCogk3IOGcUKNONHbFDepicM3ch733AFaQWsHnGTG1MZLFd4dX6rEZWlia1FqOw/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wxd705f5bf311c0c95',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968603000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 9,
  //       nickname: '外卖白菜价',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/iamuSUibIvBYLwlkF9a2ZakeEs6VCjsuiav7NmCicxMVNcf2hthiamB93ECxvMr1Hte5vib5PqdWlDCqVSPYjezOq2m2v7Q1rGPsR3/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_5867df8fdf3e',
  //       principalName: '厦门酷班科技有限公司',
  //       alias: 'cet0088',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/mmbiz_jpg/5hFdJzPJz4awx9DOcDmmGicGx1CI8DPuIo5CRw4tTQucyGqYSeSjoiaNsUETTM2JAvsichwpcHfbBH7Jqr0MaGayA/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wxcfb9490401d85c43',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968604000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 10,
  //       nickname: '外卖霸王券',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/iamuSUibIvBYLwlkF9a2ZakRShdIrp9xUGrcVHnmxuGKo5g4EKvcht6p3On755bCptm2DKKHs7lCmfcN8CTD0QUcdYd1NXib0pr/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_5167be913682',
  //       principalName: '厦门酷班科技有限公司',
  //       alias: 'cet0089',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/mmbiz_jpg/nbdQTsqkS3bczkh6p7hUH9mia3rMgJphnJuqqS8U8zQvibuHQkVwJb6YL4qzBGCZ6RVA2ZlpxZ240x7EOHnmOUpg/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wxcb86aa52b06b2d96',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968604000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 11,
  //       nickname: '外卖一起省',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/3BZicNWLOvYjUeyQPaeqK3ZLnTcRZM0pUJdNpVO5Yib9EKcbqAqSECUOlg7TKLRNHxAHMq2TibBpFkj1ISp7HrgicC2l274ibj56X/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_702e3aa60575',
  //       principalName: '厦门酷班科技有限公司',
  //       alias: 'eat978',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/mmbiz_jpg/WRlQxQdsAF9T5anypUOwlaOjSBANeOpegkOxInc0WGzQr6C06JgM5L3uXEkF24Zn0bZuaIW71Hq7852qhv5Wvw/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wx6e475c3f9dcc4221',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968900000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 12,
  //       nickname: '贫穷干饭人',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/XFJ8HdGGwGCn120pQWvwwlHAP80FzT0SLGicMaxfODeCAUgY58CTDE1wfeeHqAiaBwjksKkBCyJRm2W6ekb0HSOyuukU7Pw7zc/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_0ad117b2ccf3',
  //       principalName: '厦门酷班科技有限公司',
  //       alias: '',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/mmbiz_jpg/CsYGjWMwQ5SwHY7UKbn8AJlxticOlklWsvEXViaRGriamh1JRdq2uWRiaDrQdE2vWgbsHKqgvu3WibP4KSgb97JFG1A/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wx2410f4f16de496ca',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968901000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 13,
  //       nickname: '饭票学长',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/iamuSUibIvBYLwlkF9a2ZakYKWtZwN6Zx2WgfNdlxr7yq3QefWQ8Ay9pIqlZNp8MaK97ITBzmKkcxJMiaVsnqLibkfBlC8WibjmU3/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_96c45117ab10',
  //       principalName: '厦门酷班科技有限公司',
  //       alias: '',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/sz_mmbiz_jpg/SE7siaphdpjutxbWS9iaK47OLhbasrAOH8vCwaeibfoic3ojg7Iol0qqckULibPMAG6dCpgLeNYhFXcPQB1ebK5PqkQ/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wx522e0cddcd75f91f',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968901000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 14,
  //       nickname: '外卖券助手',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/DrYaZ026eRhBYZo4RubHryfB7tzn5m3YTnxENYDicvv2qrqhAdOmY1zFwvLD30bYrU0N3mNUadbd4M4MeGnMzJLyEAnoQTq7O/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_0fb3b9e71c17',
  //       principalName: '深圳艾尔文国际贸易有限公司',
  //       alias: '',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/sz_mmbiz_jpg/89ojBC0iawobLGwXYzQGOoNk0Uv75KiaDl9w8e9wD0xhhxK0icC0jsuJciaYR6dmpbNkjciaaaHibj6ABMJACrazwrLg/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wx960c493abd8d2189',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615968901000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 15,
  //       nickname: '外卖红包助手',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/3BZicNWLOvYjUeyQPaeqK3evT1tCm1NQ7OpOML8FfFDtM2iaOrFgme6BuBib9icicQ9Lb1x0bAt5EiaaZ48qlxicJfXBok7ichIKOCqv/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_a7cb6ccd1469',
  //       principalName: '山城区红包网络工作室',
  //       alias: '',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/mmbiz_jpg/RwuMXNiaGAqgdicm78yRUCR44ZtG13ZjuPpStRXpMVY826mwXCPwye8hCedPibZIGYVM540ibbd4whTW7IxvgZ0qTA/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wxba506b05fdf83a94',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615970400000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //     {
  //       id: 16,
  //       nickname: '免费外卖红包',
  //       headImg:
  //         'http://wx.qlogo.cn/mmopen/DrYaZ026eRhBYZo4RubHr9qQ7P8U903bY00qrchpxZmBvn8CvUKSia2htmHOicOV1ZOcYmQGGF3vEXfYoM2sUGzazwg8KAeDjR/0',
  //       serviceTypeInfo: 2,
  //       verifyTypeInfo: 0,
  //       userName: 'gh_ce6ab09ff353',
  //       principalName: '山城区红包网络工作室',
  //       alias: '',
  //       qrcodeUrl:
  //         'http://mmbiz.qpic.cn/sz_mmbiz_jpg/hTYUvPP5PVUvY0DPD3rR5EPIduty7suJl6u9tf34e6oaMu6hrzSWZkvwqpMibG0cTY3R75GwXLibYzCg0vYScYKg/0',
  //       businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
  //       funcInfo: [1, 15, 4, 7, 2, 3, 11, 6, 33, 54, 66],
  //       appID: 'wxf2ccec61e45d7f85',
  //       num: 0,
  //       status: true,
  //       syncFansState: 'success',
  //       updateTime: 1615970400000,
  //       fansNum: 0,
  //       activityFansNum: 0,
  //       groupNames: null,
  //       haveRelation: false,
  //       isMaster: false,
  //       masterId: 0,
  //     },
  //   ],
  // };

  return (
    <div className={styles.TabNavWrapper}>
      <div className={styles.TabNav}>
        {officialAccountState.list.map((item) => {
          return (
            <div
              key={item.id}
              className={`${styles.TabNavItem} ${activeId === item.id && styles.TabNavItemChose}`}
              onClick={() => {
                // setActiveId(item.id);
                onItemTap(item.id, pathname);
              }}
            >
              <i
                className={styles.TabNavItemAvatar}
                style={{
                  backgroundImage: `url(${item.headImg})`,
                }}
              />
              <span className={styles.TabNavItemNickname}>{item.nickname}</span>
              <i className={styles.TabNavItemSplit} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Aside = ({ navList, activeId }: { navList: INavItem[]; activeId: number }) => {
  const [activeIdx, setActiveIdx] = useState(-1);
  const [childActiveIdx, setChildActiveIdx] = useState(-1);

  useEffect(() => {
    const parentIdx = findNavIdx(location.pathname, navList);
    setActiveIdx(parentIdx);
    if (parentIdx > -1 && navList[parentIdx].child) {
      setChildActiveIdx(findNavIdx(location.pathname, navList[parentIdx].child!));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, navList]);

  return (
    <div className={styles.Aside}>
      {navList.map((item, itemIdx) => (
        <div className={styles.MenuArticle} key={item.name}>
          <b className={styles.MenuArticleName}>{item.name}</b>
          <ul className={styles.MenuArticleList}>
            {item.child?.map((childItem, childItemIdx) => (
              <li
                className={`${styles.MenuItem} ${
                  itemIdx === activeIdx && childItemIdx === childActiveIdx ? styles.MenuItemChose : ''
                }`}
                key={childItem.name}
                onClick={() => {
                  event.emit('history', {
                    method: 'push',
                    jumpOutside: true,
                    path: `${childItem.path}?id=${activeId}`,
                  });
                }}
              >
                <Icon type={childItem.icon} className={styles.MenuItemIcon} size={16} />
                <span className={styles.MenuItemName}>{childItem.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

function OfficialAccountHelper({ children, pathname, navList }: PropsWithChildren<Props>) {
  const [activeId, setActiveId] = useState(-1);

  useEffect(() => {
    const { id } = queryString.parse(location.search.replace('?', ''));
    setActiveId(Number(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  return (
    <div className={styles.Layout}>
      <Nav pathname={pathname} activeId={activeId} />
      <div className={styles.Container}>
        <Aside navList={navList} activeId={activeId} />
        <div className={styles.Page}>{children}</div>
      </div>
    </div>
  );
}

export default ({ children, ...props }: PropsWithChildren<Props>) => {
  return (
    <officialAccountStore.Provider>
      <OfficialAccountHelper {...props}>{children}</OfficialAccountHelper>
    </officialAccountStore.Provider>
  );
};
