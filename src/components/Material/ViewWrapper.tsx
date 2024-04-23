import { Checkbox, MenuButton, Button, Balloon } from '@alifd/next';
import deleteConfirm from '../../libs/deleteConfirm';
import handleWrapper from '../../libs/handleWrapper';
import { PropsWithChildren, useEffect, useState } from 'react';
import MaterialService from '../../services/Material';
import { useLocalStorageState, useMemoizedFn } from 'ahooks';
import React from 'react';

const MaterialViewWrapper = ({
  children,
  type,
  id,
  onRefresh,
  link,
  onEdit,
  onNameChange,
  size,
  mode,
  showType = true,
  checked,
  onChecked,
  showController,
  onCopy,
  ...props
}: PropsWithChildren<{
  type: string;
  id: number;
  onRefresh?: () => void;
  name: string;
  link?: string;
  onEdit?: () => void;
  onNameChange?: (name: string) => void;
  cols?: number;
  size?: number;
  mode?: string;
  showType?: boolean;
  checked?: boolean;
  onChecked?: (payload: boolean, type: string) => void;
  showController?: boolean;
  onCopy?: () => void;
}>) => {
  const [isPreview, setIsPreview] = useState(true);
  const [name, setName] = useState(props.name);
  const isSelectMode = mode === 'single' || mode === 'multiple';
  const isEditType = ['text', 'miniProgram', 'link', 'compositeImage', 'goods', 'freeVideo'].includes(type);
  const isEditDisabled = ['freeVideo'].includes(type);
  const handleDownload = useMemoizedFn(async () => {
    if (!link) return;

    window.open(`${link}?response-content-disposition=attachment`);
  });
  const [, setMultipleGuide] = useLocalStorageState<boolean | undefined>('guide-material-multiple-select');
  const cansSwitchMode = !showController;
  // const needShowMultipleGuide = !multipleGuide && mode !== 'multiple' && cansSwitchMode;
  const needShowMultipleGuide = false;

  useEffect(() => {
    setName(props.name);
  }, [props.name]);

  const Trigger = (
    <article
      style={{
        width: size,
      }}
    >
      <div
        className={`w-full rounded-lg   relative  group p-[1px] border-2  ${
          checked ? 'border-blue-600' : 'border-transparent'
        } ${isSelectMode && cansSwitchMode ? ' active:border-blue-600' : ''} `}
        style={{
          height: size,
        }}
      >
        <div className="rounded-md bg-gray-100 bg-opacity-80 h-full relative">
          {children}

          {showType && (
            <div className="bg-black bg-opacity-40 scale-95 origin-bottom-left backdrop-blur-md absolute bottom-2 left-2 text-white rounded-full px-2 py-0.5 overflow-hidden font-500 flex items-center text-xs z-10">
              <i className="ic-outline md-image mr-0.5 -mt-[1px]" />
              {{
                image: '图片',
                video: '视频',
                audio: '语音',
                miniProgram: '小程序',
                link: '外链图文',
                text: '文本',
              }[type] || type}
            </div>
          )}

          <div
            className={`absolute top-0 left-0 w-full h-full  group-hover:opacity-100 opacity-0 transition-opacity z-10  `}
          >
            <div
              className={`absolute top-0 left-0 w-full h-full rounded-md bg-black bg-opacity-20 ${
                showController ? `${link ? 'cursor-zoom-in' : ''}` : `${isSelectMode ? 'cursor-pointer' : ''} `
              } `}
              onClick={() => {
                if (showController) {
                  link && window.open(link);
                  return;
                }

                // STEP: 设置为已引导
                if (needShowMultipleGuide) setMultipleGuide(true);

                onChecked?.(!checked, 'itemClick');
              }}
            />

            {showController && (
              <div className=" absolute bottom-0 pb-2 flex  px-2 w-full">
                <Button
                  className="flex-grow mr-2 h-7! border-none! rounded!"
                  disabled={isEditDisabled}
                  onClick={onEdit}
                >
                  <span className="font-normal text-xs">编辑</span>
                </Button>

                <MenuButton
                  size="small"
                  label={<i className="ic-round md-more_horiz text-base " />}
                  className="next-no-icon  border-none!  opacity-90 hover:opacity-100 px-1.5!"
                  popupProps={{
                    v2: true,
                  }}
                >
                  <MenuButton.Item
                    onClick={() => {
                      setIsPreview(false);
                    }}
                  >
                    重命名
                  </MenuButton.Item>

                  <MenuButton.Item onClick={onEdit}>编辑</MenuButton.Item>

                  <MenuButton.Divider className="my-0.5 opacity-50 -mx-[1px]" />

                  <MenuButton.Item onClick={onCopy}>复制</MenuButton.Item>

                  {!isEditType && <MenuButton.Item onClick={handleDownload}>下载</MenuButton.Item>}

                  <MenuButton.Divider className="my-0.5 opacity-50 -mx-[1px]" />

                  <MenuButton.Item
                    onClick={() => {
                      deleteConfirm({
                        onOk: async () => {
                          await handleWrapper(MaterialService.Delete, {
                            payload: {
                              type,
                              ids: [id],
                            },
                            onSuccess: onRefresh,
                          });
                        },
                      });
                    }}
                  >
                    删除
                  </MenuButton.Item>
                </MenuButton>
              </div>
            )}

            {mode === 'multiple' && (
              <Checkbox
                className={`absolute left-2 top-2 scale-110 z-10  ${checked ? 'block' : 'hidden group-hover:block'}`}
                checked={checked}
                onChange={(payload) => {
                  // STEP: 设置为已引导
                  if (needShowMultipleGuide) setMultipleGuide(true);

                  onChecked?.(payload, 'checkbox');
                }}
              />
            )}
          </div>
        </div>
      </div>

      <Balloon.Tooltip
        trigger={<span className="py-1 block truncate text-center mt-2 text-gray-700 w-full">{name}</span>}
        align="t"
      >
        {name}
      </Balloon.Tooltip>
    </article>
  );

  // 没有引导过 并且 不是多选模式
  if (!needShowMultipleGuide) return Trigger;

  return (
    <Balloon.Tooltip align="tl" v2 className="next-dark" popupProps={{ offset: [0, 14] }} trigger={Trigger}>
      点击勾选，可进入“多选模式”
    </Balloon.Tooltip>
  );
};

export default MaterialViewWrapper;
