import React from 'react';
import { form, Icon, Tab } from '@cool/cool-ui';

import styles from './index.module.scss';

const listInfo = {
  page: 0,
  pageSize: 100,
  total: 4,
  last: true,
  list: [
    {
      id: 4,
      nickname: '饿么了红苞包优惠券',
      headImg:
        'http://wx.qlogo.cn/mmopen/gZ0icKCNnfiaD4lCDYHTQOpC1hSFytAk7OGnypblGGmu8JxnianwQ5iasvO8CjsibLrhq2ogGQiaVRy5azagIYUdZjo2brlqSQ3udu/0',
      serviceTypeInfo: 2,
      verifyTypeInfo: 3,
      userName: 'gh_5b18ea41c502',
      principalName: '厦门酷班科技有限公司',
      alias: '',
      qrcodeUrl:
        'http://mmbiz.qpic.cn/mmbiz_jpg/fFePp6GxmcuCM51Dl3ZROHGgAlKr7UqtdXgeAICsVL925uQqcUyNWic9h0icQ6hSGS7d3gzgZwVtP1XmEjFx348g/0',
      businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
      funcInfo: [1, 15, 4, 7, 2, 3, 11],
      appID: 'wx429cebaf0f47519d',
      num: 0,
      syncFansState: '',
    },
    {
      id: 13,
      nickname: '高徒课堂',
      headImg:
        'http://wx.qlogo.cn/mmopen/RZvxQ4IGhPBJUC4iayTJuYRzKU8V5ZeAFKvpuicIPjsiaiaBHWLCV7KxyicHmicO15D69hadS8d7HMFyqx5WdlmicM0werO0RiaWVmQu/0',
      serviceTypeInfo: 1,
      verifyTypeInfo: 0,
      userName: 'gh_230da1b3c108',
      principalName: '深圳艾尔文国际贸易有限公司',
      alias: '',
      qrcodeUrl:
        'http://mmbiz.qpic.cn/mmbiz_jpg/ibtthmhrH2WPs0Tic6KicAHE1HrclBdYcb3ia5BIuqct9Hex8fzZBHvrcia16ficBxcxfVVw6F7LFVCjEmBWkUpafrFQ/0',
      businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
      funcInfo: [1, 15, 4, 7, 2, 3, 11, 33],
      appID: 'wx74b0880f3da14d84',
      num: 0,
      syncFansState: '',
    },
    {
      id: 15,
      nickname: '外卖神器券',
      headImg:
        'http://wx.qlogo.cn/mmopen/HFtJgJcicFo6qlxt7z3sld88X5WOaR2fwJvfe6grzicwaSOkaKK4JaBJxJofGviboQRIf6ZictMl3zemp8OCkJp0ibMNQPGJndpEv/0',
      serviceTypeInfo: 2,
      verifyTypeInfo: 0,
      userName: 'gh_f037e2633d35',
      principalName: '厦门酷班科技有限公司',
      alias: '',
      qrcodeUrl:
        'http://mmbiz.qpic.cn/sz_mmbiz_jpg/BPonoCcGDGSsDzFG1XCbpzkYfkt3BmAN9XjNyaczibZVUJcjrMfyh8eo1VLkicI2t5allHsQc67rl0CmmnmUqmKA/0',
      businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
      funcInfo: [1, 15, 4, 7, 2, 3, 11, 33],
      appID: 'wxeec35dabfe559ba3',
      num: 0,
      syncFansState: '',
    },
    {
      id: 16,
      nickname: '免费外卖券',
      headImg:
        'http://wx.qlogo.cn/mmopen/SYeWkon6C6LgJyCaTFCN9Kib0jRvQzWnct2xEF0xjhwIibKoRL9B0LYhzBkNgDFOVS9DYKib4Te5nRgTp1lJN1nJhMcIB9IJsaK/0',
      serviceTypeInfo: 2,
      verifyTypeInfo: 3,
      userName: 'gh_8c77ed123fef',
      principalName: '厦门酷班科技有限公司',
      alias: '',
      qrcodeUrl:
        'http://mmbiz.qpic.cn/mmbiz_jpg/hlMcs7j0CfvLKicWgwAUVPOBueIZnC8SiaoQGhkhtO8jKwghrkt60ZNy4jkDX6tdib1ibUE24XrSWU6Vqak86WKHUQ/0',
      businessInfo: { open_card: '', open_pay: '', open_scan: '', open_shake: '', open_store: '' },
      funcInfo: [1, 15, 4, 7, 2, 3, 11, 33],
      appID: 'wx838e7216951ac18a',
      num: 0,
      syncFansState: '',
    },
  ],
};

const choseId = 15;

function Article({ item }: { item: typeof listInfo['list'][0] }) {
  return (
    <li className={`${styles.GroupItem} ${item.id === choseId && styles.GroupItemChose}`}>
      <i className={styles.GroupItemAvatar} />
      <p className={styles.GroupItemInfo}>
        <b className={styles.GroupItemName}>外卖省很多</b>
        <span className={styles.GroupItemDesc}>5分钟前更新</span>
      </p>
      <Icon />
    </li>
  );
}

function Group() {
  return (
    <div className={styles.Group}>
      {[1, 2].map((groupItem) => (
        <article className={styles.GroupArticle} key={groupItem}>
          <header className={styles.GroupArticleHeader}>
            <Icon type="-right-triangle" size={12} />
            <span className={styles.GroupArticleName}>未分组 (2)</span>
          </header>
          <div className={styles.GroupArticleContainer}>
            <ul className={styles.GroupList}>
              {listInfo.list.map((item) => (
                <Article key={item.id} item={item} />
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}

function Link() {
  return (
    <div className={`${styles.Group} ${styles.Link}`}>
      {[1, 2].map((groupItem) => (
        <article className={styles.GroupArticle} key={groupItem}>
          <header className={styles.GroupArticleHeader}>
            {/* <Icon type="-right-triangle" size={12} />
            <span className={styles.GroupArticleName}>未分组 (2)</span> */}

            <Article item={listInfo.list[2]} />
          </header>
          <div className={styles.GroupArticleContainer}>
            <ul className={styles.GroupList}>
              {listInfo.list.map((item) => (
                <Article key={item.id} item={item} />
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}

function OfficialAccountAside() {
  return (
    <div className={styles.Aside}>
      <header className={styles.Header}>
        <form.Search
          placeholder="输入公众号名称"
          style={{
            width: '222px',
          }}
        />
      </header>

      <Tab
        shape="capsule"
        size="small"
        animation={false}
        activeKey="2"
        className={`${styles.Tab} next-tab-capsule`}
        navStyle={{
          margin: '8px',
        }}
      >
        <Tab.Item title="按分组" key="1" style={{ width: '108px' }}>
          <Group />
        </Tab.Item>
        <Tab.Item title="按关联" key="2" style={{ width: '108px' }}>
          <Link />
        </Tab.Item>
      </Tab>
    </div>
  );
}

export default OfficialAccountAside;
