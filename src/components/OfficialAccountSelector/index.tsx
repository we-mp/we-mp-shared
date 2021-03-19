import { Balloon, form, Icon, Menu } from '@cool/cool-ui';
import { usePersistFn, useMount } from 'cool-hooks';
import React, { PropsWithChildren, useEffect, useMemo, useRef, useState } from 'react';

import services from '../../../../../services';
import { IGroupOfficeAccountItem, IGroupOfficeAccountList, IOfficeAccountItem } from '../../models/OfficialAccount';

import SelectorDialog from '../SelectorDialog';

import styles from './index.module.scss';

const Item = ({ item, isChose, onClick }: { item: IOfficeAccountItem; isChose: boolean; onClick: () => void }) => {
  const inInLinkGroup = useMemo(() => item.haveRelation, [item.haveRelation]);
  const isMaster = useMemo(() => item.isMaster, [item.isMaster]);

  return (
    <li
      className={`${styles.Item} ${isChose && styles.ItemChose} ${inInLinkGroup && !isMaster && styles.ItemDisable}`}
      onClick={() => {
        if (inInLinkGroup && !isMaster) return;
        onClick();
      }}
    >
      <i className={styles.ItemRadio}>
        <Icon type="select" className={styles.ItemRadioIcon} />
      </i>
      <i
        className={styles.ItemAvatar}
        style={{
          backgroundImage: `url(${item.headImg})`,
        }}
      />
      <b className={styles.ItemName}>{item.nickname}</b>
      {item.isMaster && (
        <span
          className={styles.GroupArticleTagItem}
          style={{
            flexShrink: 0,
            color: '#C6A138',
            backgroundColor: '#FFFAEA',
          }}
        >
          主号
        </span>
      )}

      <Balloon.Tooltip
        style={{
          display: inInLinkGroup && !isMaster ? 'block' : 'none',
        }}
        className="next-tooltip-black"
        trigger={<span className={styles.ItemTooltip} />}
      >
        影子组必须保存相同的选择状态，请通过主号选择
      </Balloon.Tooltip>
    </li>
  );
};

const ChoseInfo = ({ list }: { list: IOfficeAccountItem[] }) => {
  return (
    <div className={styles.ChoseInfo}>
      <span className={styles.ChoseInfoTitle}>已选择 {list.length}个</span>
      <ul className={styles.ChoseInfoList}>
        {list.map((item) => (
          <Balloon.Tooltip
            key={item.id}
            trigger={
              <li
                className={styles.ChoseInfoItem}
                key={item.id}
                style={{
                  backgroundImage: `url(${item.headImg})`,
                }}
              />
            }
            className="next-tooltip-black"
          >
            {item.nickname}
          </Balloon.Tooltip>
        ))}
      </ul>
    </div>
  );
};

function OfficialAccountSelector({
  onSubmit,
  onCancel,
}: PropsWithChildren<{
  onSubmit?: (choseIds: number[]) => void;
  onCancel?: () => void;
}>) {
  const [menuChoseIdx, setMenuChoseIdx] = useState(-1);
  const [choseIds, setChoseIds] = useState<number[]>([]);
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
    const res = await services.groupOfficial.getList();
    setState(res);
  });

  // 选择
  const handleChoseItem = usePersistFn((id: number) => {
    const idIdx = choseIds.indexOf(id);
    const item = state.list.find((childItem) => childItem.masterId === id);

    if (idIdx > -1) {
      setChoseIds((prevState) => {
        const nextState = [...prevState];
        nextState.splice(idIdx, 1);

        // STEP: 如果是影子组 => 全去除
        if (item) {
          item.officialInfoList.forEach((childItem) => {
            nextState.splice(nextState.indexOf(childItem.id), 1);
          });
        }

        return nextState;
      });
    } else {
      setChoseIds((prevState) => {
        const patchArray = [id];

        // STEP: 如果是影子组 => 全选
        if (item) {
          item.officialInfoList.forEach((childItem) => {
            if (childItem.id !== id) {
              patchArray.push(childItem.id);
            }
          });
        }

        return [...prevState, ...patchArray];
      });
    }
  });

  // 全选 TODO 主号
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

  useEffect(() => {
    if (menuChoseIdx === -1 && list.length) {
      setMenuChoseIdx(0);
    }
  }, [list.length, menuChoseIdx]);

  // useEffect(() => {
  //   console.log(searchRef.current?.focus);
  // }, [searchValue]);

  useMount(() => {
    initData();
  });

  return (
    <SelectorDialog
      title="公众号选择器"
      aside={
        <ul className={styles.MenuList}>
          {/* <li className={`${styles.MenuItem} ${menuChoseIdx === 0 && styles.MenuItemChose}`}>全部公众号 (0/10)</li> */}
          {list.map((item, itemIdx) => (
            <li
              className={`${styles.MenuItem} ${menuChoseIdx === itemIdx && styles.MenuItemChose}`}
              key={item.id}
              onClick={() => {
                setMenuChoseIdx(itemIdx);
              }}
              style={{
                display: item.officialInfoList.length ? 'flex' : 'none',
              }}
            >
              <b
                style={{
                  fontWeight: 500,
                }}
              >
                {item.name}
              </b>
              <Balloon.Tooltip
                className="next-tooltip-black"
                trigger={
                  <span
                    className={styles.GroupSectionType}
                    style={{
                      display: item.masterId > 0 ? 'block' : 'none',
                      background: '#ECC043',
                      color: '#FFFFFF',
                      borderColor: '#ECC043',
                      margin: 0,
                    }}
                  >
                    影
                  </span>
                }
              >
                影子组内的所有账号将自动保持同步设置
              </Balloon.Tooltip>
              <span style={{ margin: '0 0 0 4px', display: 'inline-block' }}>
                ({item.officialInfoList.filter((childItem) => choseIds.includes(childItem.id)).length}/
                {item.officialInfoList.length})
              </span>
            </li>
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

        // <form.Search
        //   ref={searchRef}
        //   placeholder="输入公众号名称"
        //   shape="simple"
        //   size="large"
        //   dataSource={dataSource}
        //   onChange={handleSearch}
        //   onSearch={(e) => {
        //     setSearchValue(e);
        //   }}
        //   hasClear
        //   style={{
        //     width: '208px',
        //   }}
        // />
      }
      footerRight={<ChoseInfo list={currentChoseList} />}
      onSubmit={() => {
        onSubmit?.(choseIds);
      }}
      onCancel={onCancel}
    >
      <div className={styles.Selector}>
        <div className={`${styles.ListWrapper} scroll-bar-pretty`}>
          <ul className={styles.List}>
            {searchResult.officialInfoList.length ? (
              searchResult.officialInfoList.map((item) => (
                <Item
                  key={item.id}
                  item={item}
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
