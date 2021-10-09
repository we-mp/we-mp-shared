import { usePersistFn } from 'cool-hooks';
import { Field } from '@cool/cool-ui';
import { Message } from '@cool/cool-ui';

export default (formField: Field) => {
  const formValidate = usePersistFn((validateNameList: string[], callback?: () => void) => {
    formField.validate(validateNameList, (errors) => {
      if (!errors) {
        callback?.();
        return;
      }

      const errorKeys = Object.keys(errors);
      if (errorKeys.length > 0) {
        Message.warning({
          duration: 1200,
          title: errors[errorKeys[0]].errors[0],
          className: 'message-filled',
        });
      }
    });
  });

  return { formValidate };
};
