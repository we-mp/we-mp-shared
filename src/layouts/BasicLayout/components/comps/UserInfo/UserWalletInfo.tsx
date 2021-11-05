import { RechargeExecPopApi } from '@/components/RechargeExecPop';
import { RechargeFormPopApi } from '@/components/RechargeFormPop';
import getThousandText from '@/subtree/shared/src/libs/getThousandText';
import { ERechargeMode, IPostRechargeRes, IRechargeFormState } from '@/subtree/shared/src/models/Wallet';
import UserStore from '@/subtree/shared/src/store/User';
import WalletStore from '@/subtree/shared/src/store/Wallet';
import { Button, Message } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';
import React from 'react';
import styles from './UserWalletInfo.module.scss';

export default () => {
  const walletState = WalletStore.useState();
  const walletDispatcher = WalletStore.useDispatcher();
  const userState = UserStore.useState();

  const handleRechargeExec = usePersistFn(
    (state: IRechargeFormState, result: IPostRechargeRes, callback?: () => void) => {
      const { close } = RechargeExecPopApi({
        qrCodeImageUrl: result.qrCode,
        orderNo: result.orderNo,
        rechargeMode: state.rechargeMode,
        onSuccess: () => {
          walletDispatcher.initData();
          callback?.();
          close();
        },
        onTimeout: () => {
          Message.warning({
            title: '支付超时，请重试',
            className: 'message-filled',
            duration: 1200,
          });
          walletDispatcher.initData();
          close();
        },
        onOk: () => {
          walletDispatcher.initData();
          close();
        },
        onCancel: () => {
          walletDispatcher.initData();
          close();
        },
      });
    },
  );

  const handleRechargeInput = usePersistFn(() => {
    const { close } = RechargeFormPopApi({
      state: {
        accountName: userState.userInfo.accountInfo.nickname,
        balance: walletState.walletInfo.balance,
        rechargeMoney: '',
        rechargeMode: ERechargeMode.WX,
      },
      onOk: (state, result) => {
        handleRechargeExec(state, result, () => {
          close();
        });
      },
      onCancel: () => {
        close();
      },
    });
  });

  return (
    <div className={styles.UserWalletInfo}>
      <div className={styles.UserWalletInfoTop}>
        <b className={styles.UserWalletInfoTitle}>账户余额</b>
      </div>
      <p className={styles.UserWalletInfoValue}>{getThousandText(walletState.walletInfo.balance)}</p>

      <Button size="small" type="primary" style={{ width: '60px' }} onClick={handleRechargeInput}>
        充值
      </Button>
    </div>
  );
};
