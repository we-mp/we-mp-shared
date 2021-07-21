import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Button, Dialog, Message } from '@cool/cool-ui';
import services from '@/services';
import { useDebounceFn } from 'ahooks';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import { Wechat } from 'wechat-mp-specs/typings/message';
import useLinkMiniGuide from '@/subtree/shared/src/hooks/useLinkMiniGuide';
import { usePersistFn } from 'cool-hooks';
import editorStore from '@/pages/PlanEditor/editorStore';
import { ICustomerServiceItem } from '@/models/CustomerService';

const PreviewGuide = ({
  url,
  visible,
  onOk,
  onCancel,
}: {
  url: string;
  visible: boolean;
  onOk: () => void;
  onCancel: () => void;
}) => {
  return (
    <Dialog
      visible={visible}
      footer={
        <>
          {/* <Button type="primary" className="mr1n" onClick={onOk}>
            已扫码，开始预览
          </Button> */}
          <Button type="secondary" onClick={onCancel}>
            取消
          </Button>
        </>
      }
      closeMode={[]}
    >
      <div>
        <Message title="扫描下方二维码进行预览" type="notice" shape="addon">
          <div
            style={{
              paddingTop: '8px',
              lineHeight: 1.5,
            }}
          >
            <span style={{ display: 'block' }}>1. 扫码后，后续预览可直接推送到手机上</span>
            <span>2. 默认推送至第一个选择的公众号，如更换需重新扫码</span>
          </div>
        </Message>
        <i
          style={{
            display: 'block',
            width: '240px',
            height: '240px',
            margin: '16px auto 8px',
            backgroundColor: '#e7e8e9',
            backgroundSize: 'cover',
            borderRadius: '4px',
            backgroundImage: `url(${url})`,
          }}
        />
      </div>
    </Dialog>
  );
};

export default () => {
  const [url, setUrl] = useState('');
  const [visible, setVisible] = useState(false);
  const [hasScan, setHasScan] = useState(false);
  const [hasInit, setHasInt] = useState(false);
  const params = useRef<{
    id: number;
    messageList: Wechat.Message.IMessageItem[];
    kfInfo?: ICustomerServiceItem;
  }>({
    id: 0,
    messageList: [],
    kfInfo: {
      id: 0,
      kfAccount: '',
      kfHeadImagUrl: '',
      kfId: 0,
      kfNick: '',
    },
  });
  const hasScanRef = useRef(hasScan);
  const previewTimer = useRef<{
    inst: null | number;
    loopCount: number;
    limitCount: number;
  }>({
    inst: null,
    loopCount: 0,
    limitCount: 30,
  });
  const storeState = editorStore.useState();
  const storeDispatcher = editorStore.useDispatcher();
  const { handleLinkError, LinkMiniPopPlaceholder } = useLinkMiniGuide();

  const placeholder = useMemo(
    () => (
      <PreviewGuide
        visible={visible}
        url={url}
        onOk={() => {
          requestPreview();
          setHasScan(true);
          setVisible(false);
        }}
        onCancel={() => {
          setVisible(false);
        }}
      />
    ),
    [visible, url],
  );

  const syncMiniProgram = usePersistFn(async (targetOfficialIds: number[]) => {
    await services.miniProgram.sync(targetOfficialIds);
    storeDispatcher.initMiniProgramList(storeState.postState.targetOfficialAccountIds);
  });

  async function requestPreview() {
    try {
      await services.plan.previewMessage(
        params.current.id,
        params.current.messageList,
        params.current.kfInfo?.kfAccount,
      );

      Message.success({
        duration: 1200,
        title: '已推送预览',
        className: 'message-filled',
      });
    } catch (err) {
      if (
        handleLinkError(err, {
          onOk: () => {
            requestPreview();
          },
          onClose: (list) => {
            syncMiniProgram(list.map((item) => item.officialId));
          },
        })
      ) {
        catchAndShowError(err);
      }
    }
  }

  function clearCheckPreviewResultLoop() {
    if (!previewTimer.current.inst) return;

    clearTimeout(previewTimer.current.inst);
    previewTimer.current.inst = null;
    previewTimer.current.loopCount = 0;
  }

  function startCheckPreviewResultLoop(key: string) {
    previewTimer.current.inst = setTimeout(async () => {
      try {
        const { data: result } = await services.plan.getPreviewQrCodeResult(key);
        if (result.isSet) {
          clearCheckPreviewResultLoop();
          requestPreview();
          setHasScan(true);
          setVisible(false);
          return;
        }
      } catch (err) {
        catchAndShowError(err);
        clearCheckPreviewResultLoop();
        setVisible(false);
        return;
      }

      // console.log('轮询');
      previewTimer.current.loopCount += 1;
      if (previewTimer.current.loopCount >= previewTimer.current.limitCount) {
        Message.warning({
          title: '扫码超时',
          className: 'message-filled',
        });
        clearCheckPreviewResultLoop();
        setVisible(false);
        return;
      }
      startCheckPreviewResultLoop(key);
    }, 2 * 1000);
  }

  async function handleCheckPreviewSet(key: string) {
    try {
      const { data: result } = await services.plan.getPreviewQrCodeResult(key);
      if (result.isSet) {
        requestPreview();
        return;
      }

      setVisible(true);
      startCheckPreviewResultLoop(key);
    } catch (err) {
      catchAndShowError(err);
    }
  }

  async function show(
    id: number,
    messageList: Wechat.Message.IMessageItem[],
    {
      reload,
      kfInfo,
    }: {
      reload?: boolean;
      kfInfo?: ICustomerServiceItem;
    } = {},
  ) {
    const isSameId = id === params.current.id;
    if (id <= 0) {
      Message.warning({
        duration: 1200,
        title: '请选择要推送的公众号',
        className: 'message-filled',
      });
      return;
    }

    params.current.id = id;
    params.current.messageList = messageList;
    params.current.kfInfo = kfInfo;

    if (isSameId && !reload && hasScanRef.current) {
      requestPreview();
      return;
    }
    try {
      const { data: qrCodeRes } = await services.plan.getPreviewQrCode(id);

      // CONDI: reload => 需要先解绑当前预览绑定
      if (reload) {
        await services.plan.unbindPreviewStatus(qrCodeRes.key);
      }

      setUrl(qrCodeRes.url);
      handleCheckPreviewSet(qrCodeRes.key);
    } catch (err) {
      catchAndShowError(err);
    }
  }

  const { run: initScanStatus } = useDebounceFn(
    async (id: number) => {
      if (hasInit || id < 0) return;
      const { isSet } = (await services.plan.getPreviewStatus(id)).data;
      setHasScan(isSet);
      setHasInt(true);
    },
    {
      wait: 200,
    },
  );

  useEffect(() => {
    hasScanRef.current = hasScan;
  }, [hasScan]);

  return { placeholder, LinkMiniPopPlaceholder, setVisible, show, hasScan, initScanStatus };
};
