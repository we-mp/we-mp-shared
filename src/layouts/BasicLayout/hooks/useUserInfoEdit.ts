import { UserInfoEditPopApi } from '@/components/UserInfoEditPop';
import services from '@/services';
import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';
import UserStore from '@/subtree/shared/src/store/User';
import { Message } from '@cool/cool-ui';
import { usePersistFn } from 'cool-hooks';

export default () => {
  const userState = UserStore.useState();
  const userDispatcher = UserStore.useDispatcher();

  const handleEditUserInfo = usePersistFn(() => {
    UserInfoEditPopApi({
      nickname: userState.userInfo.accountInfo.nickname,
      onSubmit: (resultNickname) => {
        submitNicknameEdit(resultNickname);
      },
    });
  });

  const submitNicknameEdit = usePersistFn(async (newNickname: string) => {
    try {
      await services.user.putNickname(newNickname);
      Message.success({
        title: '修改成功',
        className: 'message-filled',
        duration: 1200,
      });
      userDispatcher.initUserInfo();
    } catch (err) {
      catchAndShowError(err);
    }
  });

  return {
    handleEditUserInfo,
    submitNicknameEdit,
  };
};
