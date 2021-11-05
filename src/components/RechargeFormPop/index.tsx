import FormDialog from '@/subtree/shared/src/components/FormDialog';
import { createComponentApi, usePersistFn } from 'cool-hooks';
import React, { forwardRef, PropsWithChildren, useImperativeHandle, useState } from 'react';
import { Form, Input, Message, NumberPicker, Radio } from '@alifd/next';
import getThousandText from '@/subtree/shared/src/libs/getThousandText';
import { ERechargeMode, IPostRechargeRes, IRechargeFormState } from '@/subtree/shared/src/models/Wallet';
import services from '@/services';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';

interface IProps {
  state: IRechargeFormState;
  onOk?: (state: IRechargeFormState, result: IPostRechargeRes) => void;
  onCancel?: () => void;
  onClose?: () => void;
}

const formItemLayout = {
  labelCol: {
    fixedSpan: 5,
  },
  wrapperCol: {
    span: 18,
  },
};

const RechargeFormPop = ({ state, onOk, onCancel }: PropsWithChildren<IProps>) => {
  const [loading, setLoading] = useState(false);
  const [rechargeState, setRechargeState] = useState(state);

  const submitRecharge = usePersistFn(async (payload: IRechargeFormState) => {
    try {
      setLoading(true);
      const res = await services.wallet.recharge(payload);
      onOk?.(rechargeState, res.data);
    } catch (err) {
      catchAndShowError(err);
    } finally {
      setLoading(false);
    }
  });

  const handlePreSubmit = usePersistFn(() => {
    if (!rechargeState.rechargeMoney) {
      Message.warning({
        title: '充值金额有误，请重新输入',
        className: 'message-filled',
        duration: 1200,
      });
      return;
    }

    submitRecharge(rechargeState);
  });

  return (
    <FormDialog
      okProps={{
        children: loading ? '提交中' : '确定',
        loading,
        size: 'medium',
        onClick: () => {
          handlePreSubmit();
        },
      }}
      cancelProps={{
        size: 'medium',
        onClick: () => {
          onCancel?.();
        },
      }}
    >
      <Form labelAlign="left" {...formItemLayout} colon>
        <Form.Item label="充值账号">
          <Input
            value={rechargeState.accountName}
            // @ts-ignore 类型缺失
            isPreview
          />
        </Form.Item>
        <Form.Item label="当前余额">
          <Input
            value={`${getThousandText(rechargeState.balance)} 元`}
            // @ts-ignore 类型缺失
            isPreview
          />
        </Form.Item>
        <Form.Item
          label="充值金额"
          min={0.01}
          required
          asterisk={false}
          minmaxMessage="请输入0.01~9999999范围内的数字，小数点后最多两位"
          requiredMessage="请输入0.01~9999999范围内的数字，小数点后最多两位"
        >
          <NumberPicker
            name="充值金额"
            value={rechargeState.rechargeMoney}
            style={{ width: '100%' }}
            precision={2}
            placeholder="请输入充值金额"
            hasTrigger
            alwaysShowTrigger
            onChange={(val) => {
              setRechargeState({ ...rechargeState, rechargeMoney: val });
            }}
          />
        </Form.Item>
        <Form.Item label="充值方式">
          <Radio.Group
            value={rechargeState.rechargeMode}
            style={{ lineHeight: '34px' }}
            onChange={(val: ERechargeMode) => {
              setRechargeState({ ...rechargeState, rechargeMode: val });
            }}
          >
            <Radio id="wx" value="wx">
              微信
            </Radio>
          </Radio.Group>
        </Form.Item>
      </Form>
    </FormDialog>
  );
};

const RechargeFormPopRef = forwardRef<{ close: () => void }, PropsWithChildren<IProps>>((props, ref) => {
  useImperativeHandle(ref, () => ({
    close: () => {
      props.onClose?.();
    },
  }));

  return <RechargeFormPop {...props} />;
});

export const RechargeFormPopApi = createComponentApi(RechargeFormPopRef);

export default RechargeFormPop;
