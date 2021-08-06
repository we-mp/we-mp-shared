/* eslint-disable @typescript-eslint/indent */
import tokenHelper from '@/libs/token';
import SelectorDialog from '@/subtree/shared/src/components/SelectorDialog';
import TableSection from '@/subtree/shared/src/components/TableSection';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import getThousandText from '@/subtree/shared/src/libs/getThousandText';
import { Avatar } from '@alifd/next';

import { form } from '@cool/cool-ui';
import axios from 'axios';
import { createComponentApi, useMount, usePersistFn } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, ReactNode, useState } from 'react';

interface IProps {
  onClose?: () => void;
}

const { Radio } = form;
const adminRequest = axios.create({
  baseURL: 'https://we-mp-admin.pmlife.work/',
  // baseURL: 'http://127.0.0.1:7001',
});

adminRequest.interceptors.request.use((draft) => {
  // STEP: 获取token
  draft.headers = {
    ...draft.headers,
    Authorization: draft.headers.Authorization ?? `Bearer ${window.localStorage.getItem('adminCode')}`,
  };
  return draft;
});

const Title = ({ value, onChange }: { value: string; onChange: (val: string) => void }) => {
  return (
    <div className="flex flex-y-center">
      选择账号
      <Radio.Group shape="button" value={value} onChange={onChange} className="ml1n">
        <Radio value="user">账号</Radio>
        <Radio value="official">公众号</Radio>
      </Radio.Group>
    </div>
  );
};

const Account = ({ title, setChoseIds }: { title: ReactNode; setChoseIds: (val: string[]) => void }) => {
  const [listInfo, setListInfo] = useState<
    IPage<{ id: string; name: string; avatar: string; officialsNum: number; fansNum: number }>
  >({ page: 0, pageSize: 10, total: 0, last: true, list: [] });

  const [searchFilter, setSearchFilter] = useState<'name' | 'id'>('name');
  const [searchInfos, setSearchInfos] = useState({});

  const loadList = usePersistFn(
    async ({ page = 0, searchInfos: currentSearchInfos }: { page?: number; searchInfos?: { name?: string } } = {}) => {
      try {
        const res = await adminRequest.get<
          IResponse<IPage<{ id: string; name: string; avatar: string; officialsNum: number; fansNum: number }>>
        >('/api/user/list', {
          params: {
            page,
            page_size: 5,
            search_infos: currentSearchInfos,
          },
        });
        setListInfo(res.data.data);
      } catch (err) {
        catchAndShowError(err);
      }
    },
  );

  useMount(() => {
    loadList();
  });

  return (
    <TableSection
      title={title}
      style={{ boxShadow: 'none', borderRadius: 0 }}
      headerRight={
        <>
          <form.Search
            shape="simple"
            style={{ width: '280px' }}
            placeholder="请输入账户昵称"
            className="ml1n"
            filterValue={searchFilter}
            onFilterChange={setSearchFilter}
            filter={[
              {
                label: '账号昵称',
                value: 'name',
              },
              {
                label: '账号ID',
                value: 'id',
              },
            ]}
            onSearch={(val) => {
              const currentSearchInfos = {
                [searchFilter]: val,
              };
              setSearchInfos(currentSearchInfos);
              loadList({
                page: 0,
                searchInfos: currentSearchInfos,
              });
            }}
          />
        </>
      }
      paginationProps={{
        type: 'mini',
        total: listInfo.total,
        pageSize: listInfo.pageSize,
        current: listInfo.page + 1,
        onChange: (val) => {
          loadList({ page: val - 1, searchInfos });
        },
      }}
      tableProps={{
        rowSelection: {
          mode: 'single',
          onChange: (val: string[]) => {
            setChoseIds(val);
          },
        },
        style: {
          minWidth: '600px',
        },
        dataSource: listInfo.list,
        columns: [
          { title: 'ID', dataIndex: 'id', width: 80 },
          {
            title: '用户信息',
            dataIndex: 'name',
            cell: (val: string, index: number, item: { avatar: string; name: string }) => (
              <div>
                <Avatar src={item.avatar} size="small" />
                <span className="ml1n">{item.name}</span>
              </div>
            ),
          },
          { title: '公众号数', dataIndex: 'officialsNum', align: 'right' },
          {
            title: <div style={{ paddingRight: '20px' }}>粉丝数</div>,
            dataIndex: 'fansNum',
            align: 'right',
            cell: (val: number) => <div style={{ paddingRight: '20px' }}>{getThousandText(val)}</div>,
          },
        ],
      }}
    />
  );
};

const Official = ({ title, setChoseIds }: { title: ReactNode; setChoseIds: (val: string[]) => void }) => {
  const [listInfo, setListInfo] = useState<
    IPage<{
      id: string;
      name: string;
      avatar: string;
      fansNum: number;
      owner: {
        id: string;
        name: string;
        avatar: string;
      };
    }>
  >({ page: 0, pageSize: 10, total: 0, last: true, list: [] });

  const [searchFilter, setSearchFilter] = useState<'name' | 'id'>('name');
  const [searchInfos, setSearchInfos] = useState({});

  const loadList = usePersistFn(
    async ({ page = 0, searchInfos: currentSearchInfos }: { page?: number; searchInfos?: { name?: string } } = {}) => {
      try {
        const res = await adminRequest.get<
          IResponse<
            IPage<{
              id: string;
              name: string;
              avatar: string;
              fansNum: number;
              owner: {
                id: string;
                name: string;
                avatar: string;
              };
            }>
          >
        >('/api/official/list', {
          params: {
            page,
            page_size: 5,
            search_infos: currentSearchInfos,
          },
        });
        setListInfo(res.data.data);
      } catch (err) {
        catchAndShowError(err);
      }
    },
  );

  useMount(() => {
    loadList();
  });

  return (
    <TableSection
      title={title}
      style={{ boxShadow: 'none', borderRadius: 0 }}
      headerRight={
        <>
          <form.Search
            shape="simple"
            style={{ width: '280px' }}
            placeholder="请输入公众号名称"
            className="ml1n"
            filterValue={searchFilter}
            onFilterChange={setSearchFilter}
            filter={[
              {
                label: '公众号名称',
                value: 'name',
              },
              {
                label: '公众号ID',
                value: 'id',
              },
            ]}
            onSearch={(val) => {
              const currentSearchInfos = {
                [searchFilter]: val,
              };
              setSearchInfos(currentSearchInfos);
              loadList({
                page: 0,
                searchInfos: currentSearchInfos,
              });
            }}
          />
        </>
      }
      paginationProps={{
        type: 'mini',
        total: listInfo.total,
        pageSize: listInfo.pageSize,
        current: listInfo.page + 1,
        onChange: (val) => {
          loadList({ page: val - 1, searchInfos });
        },
      }}
      tableProps={{
        rowSelection: {
          mode: 'single',
          onChange: (val: string[]) => {
            const [choseId] = val;
            const choseItem = listInfo.list.find((item) => item.id === choseId);
            if (choseItem) {
              setChoseIds([choseItem.owner.id]);
            }
          },
        },
        style: {
          minWidth: '600px',
        },
        dataSource: listInfo.list,
        columns: [
          { title: 'ID', dataIndex: 'id', width: 80 },
          {
            title: '公众号信息',
            dataIndex: 'name',
            cell: (val: string, index: number, item: { avatar: string; name: string }) => (
              <div>
                <Avatar src={item.avatar} size="small" />
                <span className="ml1n">{item.name}</span>
              </div>
            ),
          },
          {
            title: '账号信息',
            dataIndex: 'owner',
            cell: (owner: { avatar: string; name: string; id: string }) => (
              <div>
                <Avatar src={owner.avatar} size="small" />
                <span className="ml1n">
                  {owner.name}
                  <span style={{ fontSize: '12px', opacity: 0.5 }}>（ID:{owner.id}）</span>
                </span>
              </div>
            ),
          },
          {
            title: <div style={{ paddingRight: '20px' }}>粉丝数</div>,
            dataIndex: 'fansNum',
            align: 'right',
            cell: (val: number) => <div style={{ paddingRight: '20px' }}>{getThousandText(val)}</div>,
          },
        ],
      }}
    />
  );
};

function UserSelector({ onClose }: IProps) {
  const [mode, setMode] = useState('user');
  const [choseIds, setChoseIds] = useState<string[]>([]);
  const handleSubmit = usePersistFn(async () => {
    if (!choseIds.length) return;

    // STEP: 获取指定用户token
    let token = '';

    try {
      // STEP: 获取debugToken
      const res = await adminRequest.post<IResponse<{ token: string }>>('/api/token/exchange/admin2other', {
        targetId: choseIds[0],
      });

      token = res.data.data.token;
    } catch (err) {
      catchAndShowError(err);
      return;
    }

    // STEP: 清除本地token
    tokenHelper.clearToken();

    // STEP: 储存token
    tokenHelper.saveToken(token);

    // STEP: 刷新页面
    history.go(0);
  });

  return (
    <SelectorDialog
      selectorStyle={{
        maxWidth: '700px',
      }}
      onSubmit={handleSubmit}
      onCancel={onClose}
    >
      {mode === 'user' ? (
        <Account title={<Title value={mode} onChange={setMode} />} setChoseIds={setChoseIds} />
      ) : (
        <Official title={<Title value={mode} onChange={setMode} />} setChoseIds={setChoseIds} />
      )}
    </SelectorDialog>
  );
}

const UserSelectorRef = forwardRef<{ close: () => void }, PropsWithChildren<IProps>>((props, ref) => {
  return <UserSelector {...props} />;
});

export const UserSelectorApi = createComponentApi(UserSelectorRef);

export default UserSelector;
