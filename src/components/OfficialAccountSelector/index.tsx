import { usePersistFn, useMount, createComponentApi } from 'cool-hooks';
import { form, Message, MessageProps } from '@cool/cool-ui';
import React, { forwardRef, PropsWithChildren, useEffect, useMemo, useState } from 'react';

import services from '../../../../../services';
import { IGroupOfficeAccountItem, IGroupOfficeAccountList, IOfficeAccountItem } from '../../models/OfficialAccount';

// Libs
import catchAndShowError from '../../libs/catchAndShowError';

// Comps
import Item from './Comps/Item';
import MenuItem from './Comps/MenuItem';
import ChoseInfo from './Comps/ChoseInfo';
import SelectorDialog from '../SelectorDialog';

import styles from './index.module.scss';

interface IProps {
  title?: string;
  initialChoseIds?: number[];
  closeAfterSubmit?: boolean;
  messageProps?: MessageProps;
  /** 是否禁止影子组副号选择 */
  disableLinkChildChoose?: boolean;
  onSubmit?: (choseIds: number[]) => void;
  onCancel?: () => void;
  onClose?: () => void;
}

function OfficialAccountSelector({
  title = '公众号选择器',
  messageProps,
  disableLinkChildChoose = true,
  initialChoseIds = [],
  closeAfterSubmit,
  onSubmit,
  onCancel,
  onClose,
}: PropsWithChildren<IProps>) {
  const [menuChoseIdx, setMenuChoseIdx] = useState(-1);
  const [visible, setVisible] = useState(true);
  const [choseIds, setChoseIds] = useState<number[]>(initialChoseIds);
  const [state, setState] = useState<IGroupOfficeAccountList>({
    page: 10,
    pageSize: 10,
    total: 0,
    last: false,
    list: [],
  });
  // const searchRef = useRef(null);
  const [searchResult, setSearchResult] = useState<IGroupOfficeAccountItem>({
    id: -1,
    name: '搜索结果',
    officialInfoList: [],
    masterId: -1,
  });

  // const [searchValue, setSearchValue] = useState('');

  const list = useMemo(() => {
    const result: IGroupOfficeAccountItem[] = [
      { id: -1, name: '所有', officialInfoList: [], masterId: 0 },
      ...state.list,
    ];

    state.list.forEach((item) => {
      item.officialInfoList.forEach((childItem) => {
        result[0].officialInfoList.push(childItem);
      });
    });

    return result;
  }, [state.list]);
  const listAll = useMemo<IOfficeAccountItem[]>(() => (list.length ? list[0].officialInfoList : []), [list]);

  const dataSource = useMemo(() => {
    if (!list.length) return [];
    return list[0].officialInfoList.map((item) => ({ label: item.nickname, value: item.id }));
  }, [list]);

  const currentPageSelectedCount = useMemo(() => {
    if (!list.length || menuChoseIdx === -1) return 0;
    const currentList = list[menuChoseIdx];

    return currentList.officialInfoList.filter((item) => choseIds.includes(item.id)).length;
  }, [choseIds, menuChoseIdx, list]);

  const isCurrentPageAllSelected = useMemo(() => {
    if (!list.length || menuChoseIdx === -1 || !list[menuChoseIdx].officialInfoList.length) return false;

    return currentPageSelectedCount === list[menuChoseIdx].officialInfoList.length;
  }, [currentPageSelectedCount, menuChoseIdx, list]);

  const currentChoseList = useMemo(() => {
    return listAll.filter((item) => choseIds.includes(item.id));
  }, [listAll, choseIds]);

  const initData = usePersistFn(async () => {
    try {
      const res = await services.groupOfficial.getList();
      setState(res);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  // 选择
  const handleChoseItem = usePersistFn((id: number) => {
    const idIdx = choseIds.indexOf(id);
    const item = state.list.find((childItem) => childItem.masterId === id);

    if (idIdx > -1) {
      setChoseIds((prevState) => {
        const nextState = [...prevState];
        nextState.splice(idIdx, 1);

        if (disableLinkChildChoose) {
          // STEP: 如果是影子组 => 全去除
          if (item) {
            item.officialInfoList.forEach((childItem) => {
              if (nextState.indexOf(childItem.id) > -1) nextState.splice(nextState.indexOf(childItem.id), 1);
            });
          }
        }

        return nextState;
      });
    } else {
      setChoseIds((prevState) => {
        const patchArray = [id];

        if (disableLinkChildChoose) {
          // STEP: 如果是影子组 => 全选
          if (item) {
            item.officialInfoList.forEach((childItem) => {
              if (childItem.id !== id) {
                patchArray.push(childItem.id);
              }
            });
          }
        }

        return [...prevState, ...patchArray];
      });
    }
  });

  // 全选
  const handleSelectAll = usePersistFn(() => {
    const currentList = list[menuChoseIdx];

    if (isCurrentPageAllSelected) {
      setChoseIds((prevState) => {
        const nextState: number[] = [];

        currentList.officialInfoList.forEach((item) => {
          if (prevState.indexOf(item.id) === -1) {
            nextState.push(item.id);
          }
        });

        return nextState;
      });

      return;
    }

    setChoseIds((prevState) => {
      const nextState = [...prevState];

      currentList.officialInfoList.forEach((item) => {
        if (!prevState.includes(item.id)) {
          nextState.push(item.id);
        }
      });

      return nextState;
    });
  });

  // 搜索结果
  const handleSearch = usePersistFn((id: number) => {
    if (id === undefined) {
      setSearchResult((prevState) => ({
        ...prevState,
        officialInfoList: [],
      }));
      return;
    }
    if (!list.length) return;
    const resultItem = list[0].officialInfoList.find((item) => item.id === id);
    if (!resultItem) return;
    setSearchResult((prevState) => ({
      ...prevState,
      officialInfoList: [resultItem],
    }));
  });

  const handleCancel = usePersistFn(() => {
    setVisible(false);
    onCancel?.();
  });

  const handleSubmit = usePersistFn(() => {
    onSubmit?.(choseIds);
    if (closeAfterSubmit) {
      setVisible(false);
      setTimeout(() => {
        onClose?.();
      }, 600);
    }
  });

  useEffect(() => {
    if (menuChoseIdx === -1 && list.length) {
      setMenuChoseIdx(0);
    }
  }, [list.length, menuChoseIdx]);

  useMount(() => {
    initData();
  });

  return (
    <SelectorDialog
      title={title}
      visible={visible}
      dialogProps={{
        style: {
          minWidth: '1040px',
        },
      }}
      afterClose={onClose}
      headerRight={messageProps && <Message {...messageProps} />}
      aside={
        <ul
          className={styles.MenuList}
          style={{
            marginTop: '24px',
          }}
        >
          {list.map((item, itemIdx) => (
            <MenuItem
              key={item.id}
              item={item}
              choseIds={choseIds}
              isChose={menuChoseIdx === itemIdx}
              onItemTap={() => {
                setMenuChoseIdx(itemIdx);
              }}
            />
          ))}
        </ul>
      }
      asideTop={
        <form.Select
          size="large"
          placeholder="输入公众号名称"
          showSearch
          hasClear
          style={{
            width: '208px',
          }}
          onChange={handleSearch}
        >
          {dataSource.map((item) => (
            <form.Select.Option key={item.value} value={item.value}>
              {item.label}
            </form.Select.Option>
          ))}
        </form.Select>
      }
      footerRight={<ChoseInfo list={currentChoseList} />}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
    >
      <div className={styles.Selector}>
        <div className={`${styles.ListWrapper} scroll-bar-pretty`}>
          <ul className={styles.List}>
            {searchResult.officialInfoList.length ? (
              searchResult.officialInfoList.map((item) => (
                <Item
                  key={item.id}
                  item={item}
                  disableLinkChildChoose={disableLinkChildChoose}
                  isChose={choseIds.includes(item.id)}
                  onClick={() => {
                    handleChoseItem(item.id);
                  }}
                />
              ))
            ) : (
              <>
                {list[menuChoseIdx]?.officialInfoList.map((item) => (
                  <Item
                    key={item.id}
                    item={item}
                    disableLinkChildChoose={disableLinkChildChoose}
                    isChose={choseIds.includes(item.id)}
                    onClick={() => {
                      handleChoseItem(item.id);
                    }}
                  />
                ))}
              </>
            )}
          </ul>
        </div>
        <div className={styles.SelectorFooter}>
          <form.Radio
            label="全选"
            checked={isCurrentPageAllSelected}
            onClick={handleSelectAll}
            style={{
              display: searchResult.officialInfoList.length ? 'none' : 'inline-block',
            }}
          />
        </div>
      </div>
    </SelectorDialog>
  );
}

export default OfficialAccountSelector;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const comRef = forwardRef<{ close: () => void }, PropsWithChildren<IProps>>((props, ref) => {
  return <OfficialAccountSelector {...props} />;
});

export const OfficialAccountSelectorApi = createComponentApi(comRef);
