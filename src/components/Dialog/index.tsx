import { DialogProps, Dialog as DialogOrigin } from '@cool/cool-ui';
import React from 'react';

const Dialog = ({
  showFooterDivider = true,
  ...dialogProps
}: DialogProps & {
  showFooterDivider?: boolean;
}) => (
  <DialogOrigin
    {...dialogProps}
    className={`${showFooterDivider ? '' : 'no-footer-divider'} ${dialogProps.className}`}
  />
);

Dialog.show = DialogOrigin.show;
Dialog.alert = DialogOrigin.alert;
Dialog.confirm = DialogOrigin.confirm;

export default Dialog;
