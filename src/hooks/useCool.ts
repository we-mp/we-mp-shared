import useLoginPopup from '@/hooks/useLoginPopup';
import useReloadOfficialList from '@/hooks/useReloadOfficialList';
import useUnauthorized from '@/hooks/useUnauthorized';

export const useCool = () => {
  // STEP: 登录
  useLoginPopup();

  // STEP: 未登录
  useUnauthorized();

  // STEP: 刷新公众号列表
  useReloadOfficialList();
};
