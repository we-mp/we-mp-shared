import services from '@/services';
import FormDialog from '@/subtree/shared/src/components/FormDialog';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import { ERechargeMode, ERechargeResultStatus } from '@/subtree/shared/src/models/Wallet';
import { Message } from '@alifd/next';
import { createComponentApi, useMount, usePersistFn, useUnmount } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, useImperativeHandle, useRef } from 'react';

interface IProps {
  qrCodeImageUrl: string;
  orderNo: string;
  rechargeMode: ERechargeMode;
  onClose?: () => void;
  onSuccess?: () => void;
  onTimeout?: () => void;
  onOk?: () => void;
  onCancel?: () => void;
}

const rechargeModeTips = {
  [ERechargeMode.WX]: '请打开手机微信，扫一扫完成支付',
};

function RechargeExecPop({
  qrCodeImageUrl,
  orderNo,
  rechargeMode,
  onClose,
  onSuccess,
  onTimeout,
  onOk,
  onCancel,
}: IProps) {
  const checkRef = useRef<{
    inst: number | null;
    limitCount: number;
    count: number;
  }>({
    inst: null,
    limitCount: 450, // 十五分钟
    count: 0,
  });

  const startCheckRechargeResult = usePersistFn((payload: string) => {
    checkRef.current.inst = setTimeout(async () => {
      try {
        // 支付超时
        if (checkRef.current.count >= checkRef.current.limitCount) {
          clearCheckRechargeResult();
          onTimeout?.();
          return;
        }

        const res = await services.wallet.checkRecharge(payload);
        const { status } = res.data;

        // 未支付 => 继续监听
        if (status === ERechargeResultStatus.WAITING) {
          checkRef.current.count += 1;
          startCheckRechargeResult(payload);
          return;
        } else if (status === ERechargeResultStatus.SUCCESS) {
          // 支付成功
          clearCheckRechargeResult();
          Message.success({
            title: '充值成功',
            className: 'message-filled',
            duration: 1200,
          });
          onSuccess?.();
        }
      } catch (err) {
        clearCheckRechargeResult();
        catchAndShowError(err);
      }
    }, 2000);
  });

  const clearCheckRechargeResult = usePersistFn(() => {
    clearTimeout(checkRef.current.inst);
    checkRef.current.inst = null;
    checkRef.current.count = 0;
  });

  useMount(() => {
    startCheckRechargeResult(orderNo);
  });

  useUnmount(() => {
    clearCheckRechargeResult();
  });

  return (
    <FormDialog
      title="订单支付"
      desc={rechargeModeTips[rechargeMode]}
      okProps={{
        onClick: () => {
          onOk?.();
          onClose?.();
        },
      }}
      cancelProps={{
        onClick: () => {
          onCancel?.();
          onClose?.();
        },
      }}
    >
      <div className="pl3n pr3n pb3n">
        <i
          style={{
            display: 'block',
            width: '200px',
            height: '200px',
            background: `url(${qrCodeImageUrl}) no-repeat`,
            backgroundSize: '100% 100%',
          }}
        />
      </div>
    </FormDialog>
  );
}

const RechargeExecPopRef = forwardRef<{ close: () => void }, PropsWithChildren<IProps>>((props, ref) => {
  useImperativeHandle(ref, () => ({
    close: () => {
      props.onClose?.();
    },
  }));

  return <RechargeExecPop {...props} />;
});

export const RechargeExecPopApi = createComponentApi(RechargeExecPopRef);

export default RechargeExecPop;
