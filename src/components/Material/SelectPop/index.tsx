import { Button, Form, Modal, Spin, Tabs } from '@douyinfe/semi-ui';
import { IconSearch } from '@douyinfe/semi-icons';
import { useMemo, useRef, useState } from 'react';
import MaterialService, { IMaterialListRes } from '../../../services/Material';
import { useGetState, useInfiniteScroll } from 'ahooks';
import MaterialList from '../List';
import React from 'react';
import SemiInput from '../../SemiInput';

export const MATERIAL_TAB_DATASOURCE = [
  { label: '文本', value: 'text' },
  { label: '小程序', value: 'miniProgram' },
  { label: '图片', value: 'image' },
  { label: '语音', value: 'audio' },
  { label: '视频', value: 'video' },
  { label: '外链图文', value: 'link' },
];

interface IRecord {
  id: number;
  type: string;
}

interface IProps {
  defaultType: string;
  showTab?: boolean;
  mode?: string;
  onSubmit?: (value: IRecord[], values: IMaterialListRes['list']) => void;
  onClose?: () => void;
}

function MaterialSelector({ mode, defaultType, showTab, onSubmit, onClose }: IProps) {
  const [activeType, setActiveType] = useState(defaultType);
  const [search, setSearch] = useGetState({ name: '' });
  const [value, setValue] = useState<IRecord[]>([]);

  const ref = useRef<HTMLDivElement | null>(null);
  const recordsRef = useRef<IMaterialListRes['list']>([]);

  const countMap = useMemo(() => {
    const map: Record<string, number> = {};
    value.forEach((item) => {
      if (map[item.type]) {
        map[item.type] += 1;
      } else {
        map[item.type] = 1;
      }
    });
    return map;
  }, [value]);

  const { data, loading } = useInfiniteScroll(
    async (data) => {
      const page = (data?.page ?? -1) + 1;
      const res = await MaterialService.List({
        page,
        pageSize: 20,
        type: activeType,
        ...search,
      });
      return {
        ...res,
        list: res.list || [],
      };
    },
    {
      target: ref,
      isNoMore: (d) => !!d?.last,
      reloadDeps: [activeType, search],
    },
  );

  return (
    <Spin spinning={loading}>
      <div
        className="flex flex-col pb-6"
        style={{
          maxHeight: 'calc(-260px + 100vh)',
        }}
      >
        <div className="flex-shrink-0 my-2">
          <Form<{ name: string }>
            layout="horizontal"
            initValues={search}
            onValueChange={(values) => {
              setSearch(JSON.parse(JSON.stringify(values)));
            }}
          >
            <SemiInput
              field="name"
              placeholder="搜索名称"
              noLabel
              showClear
              suffix={<IconSearch className="!text-gray-300" />}
            />
          </Form>
        </div>

        {showTab && (
          <div className="flex-shrink-0 mb-2">
            <Tabs activeKey={activeType} onChange={setActiveType}>
              {MATERIAL_TAB_DATASOURCE.map((item) => (
                <Tabs.TabPane
                  key={item.value}
                  tab={
                    <div className="h-7 relative pt-1.5 ">
                      {!!countMap[item.value] && (
                        <span className="absolute top-0 -right-3 w-4 h-4 bg-red-500 rounded-full text-white text-center leading-4 text-xs bold scale-75">
                          {countMap[item.value]}
                        </span>
                      )}
                      <span>{item.label}</span>
                    </div>
                  }
                  itemKey={item.value}
                />
              ))}
            </Tabs>
          </div>
        )}

        <div className="flex-grow overflow-scroll" ref={ref}>
          <MaterialList
            mode={mode}
            showType={false}
            itemSize={170}
            dataSource={data?.list}
            checkedValue={value.filter((item) => item.type === activeType).map((item) => item.id)}
            onCheckedValueChange={(ids, type) => {
              recordsRef.current = [
                ...(recordsRef.current || []).filter((item) => item.type !== activeType),
                ...ids.map((id) => data?.list.find((item) => item.id === id && item.type === activeType)),
              ];

              const newValue = recordsRef.current.map((item) => ({
                id: item.id || 0,
                type: item.type || '',
              }));

              setValue(newValue);

              if (mode === 'multiple') {
              } else {
                onSubmit?.(newValue, recordsRef.current);
                onClose?.();
              }
            }}
          />
        </div>
      </div>

      {mode === 'multiple' && (
        <footer className="mt-5 w-full h-14  flex items-center justify-between border-t border-gray-100 bg-white z-20">
          <span>已选 {value.length} </span>
          <div>
            <Button type="tertiary" theme="light" className="mx-2" onClick={onClose}>
              取 消
            </Button>
            <Button
              type="primary"
              theme="solid"
              onClick={() => {
                onSubmit?.(value, recordsRef.current);
                onClose?.();
              }}
            >
              确定
            </Button>
          </div>
        </footer>
      )}
    </Spin>
  );
}

MaterialSelector.show = (props: IProps) => {
  const inst = Modal.info({
    title: '素材库',
    width: 800,
    icon: false,
    className: 'content-bg-gray-50',
    footer: false,
    content: (
      <MaterialSelector
        {...props}
        onClose={() => {
          props.onClose?.();
          inst.destroy();
        }}
      />
    ),
    zIndex: 1001,
  });

  return inst;
};

export default MaterialSelector;
