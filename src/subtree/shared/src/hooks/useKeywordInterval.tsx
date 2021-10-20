/* eslint-disable no-confusing-arrow */
import services from '@/services';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import { QuickShowConfig } from '@alifd/next/types/dialog';
import { Dialog } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';
import React, { useMemo, useState } from 'react';

const KeywordIntervalGuide = ({ tips, visible }: { tips: string; visible: boolean }) => {
  return (
    <div className="mt1n" style={{ opacity: visible ? 1 : 0, fontSize: 12, color: '#9ca0a9' }}>
      {tips}
    </div>
  );
};

const useKeywordInterval = ({ tips, dialogConfig }: { tips?: string; dialogConfig?: QuickShowConfig }) => {
  const [tipVisible, setTipVisible] = useState(false);

  const TipsPlaceholder = useMemo(
    () => <KeywordIntervalGuide tips={tips ?? ''} visible={tipVisible} />,
    [tipVisible, tips],
  );

  const checkCurrentKeywordInterval = usePersistFn(async (planId: number) => {
    try {
      const res = await services.keyword.getPlanReplyIntervalSeconds(planId);
      setTipVisible(res > 60);
    } catch (err) {
      catchAndShowError(err);
    }
  });

  const validateKeywordInterval = usePersistFn(async (planIds: number[]) => {
    try {
      const res = await services.keyword.batchGetPlanReplyIntervalSeconds(planIds);
      if (Math.max(...res) > 60) {
        Dialog.confirm({
          ...dialogConfig,
        });
        return;
      }

      if (!dialogConfig) return;
      dialogConfig.onOk && dialogConfig.onOk();
    } catch (err) {
      catchAndShowError(err);
      if (!dialogConfig) return;
      dialogConfig.onOk && dialogConfig.onOk();
    }
  });

  return {
    TipsPlaceholder,
    checkCurrentKeywordInterval,
    validateKeywordInterval,
  };
};

export default useKeywordInterval;
