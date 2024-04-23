import { IMaterialInsertReq } from '../../../services/Material';

import React from 'react';

interface IProps {
  type: string;
  mode: 'create' | 'edit';
  defaultValue?: IMaterialInsertReq & { id?: number };
  onSuccess?: () => void;
  onClose?: () => void;
}

function MaterialEditor({ type, mode, defaultValue, onSuccess, onClose }: IProps) {
  return <div></div>;
}

MaterialEditor.show = (props: IProps) => {};

export default MaterialEditor;
