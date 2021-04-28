import React, { PropsWithChildren, useEffect, useMemo } from 'react';
import FormDialog from '../FormDialog';
import { Button, Icon } from '@cool/cool-ui';

import styles from './index.module.scss';
import { IMiniProgramCheckItem, IMiniProgramCheckResult } from '../../models/MiniProgram';
import { useImmerState, usePersistFn } from 'cool-hooks';
import services from '@/services';
import catchAndShowError from '../../libs/catchAndShowError';

type IMiniProgramStatus = 'prepare' | 'success' | 'fail';

interface IMiniProgramExtraItem {
  appid: string;
  nickname: string;
  headImgUrl: string;
  status: IMiniProgramStatus;
}

const MiniList = ({
  officialId,
  miniList,
}: {
  officialId: number;
  miniList: Array<{
    appid: string;
    nickname: string;
    headImgUrl: string;
  }>;
}) => {
  const [miniExtraList, setMiniExtraList] = useImmerState<IMiniProgramExtraItem[]>([]);

  useEffect(() => {
    if (miniList.length <= 0) {
      setMiniExtraList(() => []);
      return;
    }

    setMiniExtraList(() => miniList.map((item) => ({ ...item, status: 'prepare' })));
  }, [miniList, setMiniExtraList]);

  const submitLink = usePersistFn(async (appid: string, itemIdx: number) => {
    try {
      await services.miniProgram.link(officialId, appid);
      setMiniExtraList((draft) => {
        draft[itemIdx].status = 'success';
      });
    } catch (err) {
      setMiniExtraList((draft) => {
        draft[itemIdx].status = 'fail';
      });
      catchAndShowError(err);
    }
  });

  return (
    <div className={styles.MiniList}>
      {miniExtraList.map((item, index) => {
        return (
          <div key={item.appid} className={styles.MiniItem}>
            <img referrerPolicy="no-referrer" src={item.headImgUrl} className={styles.MiniAvatar} />
            <div className={styles.MiniInfo}>
              <div className={styles.MiniName}>{item.nickname}</div>
              <div className={styles.MiniAppid}>{item.appid}</div>
            </div>
            <div className={styles.MiniStatus}>
              <Button
                type="primary"
                size="medium"
                className={styles.MiniLinkBtn}
                style={{ display: item.status === 'prepare' ? 'block' : 'none' }}
                onClick={() => submitLink(item.appid, index)}
              >
                点击关联
              </Button>

              <div className={styles.MiniLinkResult} style={{ display: item.status === 'success' ? 'flex' : 'none' }}>
                <Icon type="select" size="xs" className={styles.MiniLinkIcon} />
                <div className={styles.MiniLinkSuccessText}>已关联</div>
              </div>

              <div className={styles.MiniLinkResult} style={{ display: item.status === 'fail' ? 'flex' : 'none' }}>
                <Icon type="prompt" size="xs" className={styles.MiniLinkResultIcon} />
                <div className={styles.MiniLinkResultText}>关联失败</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const OfficialList = ({ officialList }: { officialList: IMiniProgramCheckItem[] }) => {
  return (
    <div className={styles.List}>
      {officialList.map((item) => {
        return (
          <div key={item.officialId} className={styles.Item}>
            <div className={styles.ItemName}>{item.nickname}</div>
            <MiniList officialId={item.officialId} miniList={item.mini} />
          </div>
        );
      })}
    </div>
  );
};

export default ({
  list,
  onOk,
  onCancel,
  onClose,
}: PropsWithChildren<{
  list: IMiniProgramCheckResult['list'];
  onOk?: () => void;
  onCancel?: () => void;
  onClose?: () => void;
}>) => {
  const maskPopVisible = useMemo(() => {
    let miniCount = 0;
    list.forEach((item) => {
      miniCount += item.mini.length;
    });
    return miniCount > 4 || (list.length >= 2 && miniCount >= 4);
  }, [list]);

  return (
    <FormDialog
      title="关联小程序"
      desc={
        <>
          本次提交内容中包含部分未关联的小程序，需要手动进行关联
          <div />
          注意：由于微信限制，每个公众号每月只能绑定3个不同主体小程序
        </>
      }
      okProps={{
        children: '再次尝试',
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
      <>
        <div className={styles.Container}>
          <OfficialList officialList={list} />
        </div>
        <div className={styles.Mask}>
          <div className={styles.MaskPop} style={{ display: maskPopVisible ? 'block' : 'none' }} />
        </div>
      </>
    </FormDialog>
  );
};
