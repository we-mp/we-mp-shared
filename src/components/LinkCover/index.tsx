import { usePersistFn } from 'cool-hooks';
import { Loading, Popconfirm, Button } from '@cool/cool-ui';
import React, { PropsWithChildren, useEffect } from 'react';

import styles from './index.module.scss';
import useLinkCover from './useLinkCover';
import useOfficialId from '../../hooks/useOfficialId';
import OfficialHelperLayoutEvent from '../../libs/OfficialHelperLayoutEvent';
import UserStore from '../../store/User';

const Container = ({ goSetting, onCancelLink }: { goSetting?: () => void; onCancelLink?: () => void }) => {
  const userState = UserStore.useState();

  return (
    <div className={styles.LinkCover}>
      <i className={styles.Icon} />
      <p className={styles.Text}>影子组成员设置将自动保持与主号同步，无需重复设置</p>
      {userState.userInfo.isSuperAdmin && (
        <footer className={styles.Footer}>
          <Popconfirm
            title="是否取消关联"
            onConfirm={onCancelLink}
            okButtonProps={{
              warning: true,
            }}
            cancelButtonProps={{
              type: 'secondary',
            }}
          >
            <Button type="secondary" size="small">
              取消关联
            </Button>
          </Popconfirm>

          <Button type="primary" size="small" className="ml1n" onClick={goSetting}>
            前往主号设置
          </Button>
        </footer>
      )}
    </div>
  );
};

const AutoFurther = ({ children, reloadData }: PropsWithChildren<{ reloadData?: () => void }>) => {
  const [officialId, setOfficialId] = useOfficialId();
  const { linkState, initLinkState, cancelLink } = useLinkCover();

  const handleCancelLink = usePersistFn(() => {
    cancelLink(officialId, () => {
      reloadData?.();
      OfficialHelperLayoutEvent.reloadTab();
    });
  });

  const handleGoLinkMaster = usePersistFn(() => {
    setOfficialId(linkState.masterInfo.id);
  });

  useEffect(() => {
    initLinkState(officialId);
  }, [officialId, initLinkState]);

  return (
    <LinkCover visible={linkState.coverVisible} onCancelLink={handleCancelLink} goSetting={handleGoLinkMaster}>
      {children}
    </LinkCover>
  );
};

const LinkCover = ({
  visible,
  children,
  goSetting,
  onCancelLink,
}: PropsWithChildren<{
  visible: boolean;
  goSetting?: () => void;
  onCancelLink?: () => void;
}>) => (
  <Loading
    style={{ display: 'block', height: '100%' }}
    className="next-loading-full next-loading-clickable next-loading-opacity-60"
    indicator={<Container goSetting={goSetting} onCancelLink={onCancelLink} />}
    visible={visible}
  >
    {children}
  </Loading>
);

const LinkCoverAuto = ({
  officialId,
  children,
  goSetting,
  onCancelLink,
}: PropsWithChildren<{ officialId: number; goSetting?: (masterId: number) => void; onCancelLink?: () => void }>) => {
  const { linkState, initLinkState, cancelLink } = useLinkCover();

  const handleCancelLink = usePersistFn(() => {
    cancelLink(officialId, onCancelLink);
  });

  useEffect(() => {
    initLinkState(officialId);
  }, [officialId, initLinkState]);

  return (
    <LinkCover
      visible={linkState.coverVisible}
      onCancelLink={handleCancelLink}
      goSetting={() => {
        goSetting?.(linkState.masterInfo.id);
      }}
    >
      {children}
    </LinkCover>
  );
};

LinkCover.Auto = LinkCoverAuto;
LinkCover.AutoFurther = AutoFurther;

export default LinkCover;
