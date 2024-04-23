import { IMaterialInsertReq } from '../../services/Material';

export type IMessage = IMaterialInsertReq & {
  id?: number;
};

export interface IImageElementProps {
  value?: string;
  onChange?: (payload: string) => void;
  isPreview?: boolean;
  chooseFromMaterial?: boolean;
  materialId?: number;
  onMaterialIdChange?: (materialIds?: number[]) => void;
  maxSize?: number;
  scope?: string;
}
