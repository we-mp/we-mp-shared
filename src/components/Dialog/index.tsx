import { DialogProps, Dialog } from '@cool/cool-ui';
import React from 'react';

export default ({
  showFooterDivider = true,
  ...dialogProps
}: DialogProps & {
  showFooterDivider?: boolean;
}) => (
  <Dialog {...dialogProps} className={`${showFooterDivider ? '' : 'no-footer-divider'} ${dialogProps.className}`} />
);
