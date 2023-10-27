import { ReactNode } from 'react';

export interface IPackage {
  name: string;
  id: number;
  bgImage?: string;
  bgSize?: string;
  bgColor?: string;
  tip?: string;
  children?: IPackage[];
  price: number;
}

export interface IDetailRecord {
  name: string | ReactNode;
  price?: number;
  num?: number;
  duration?: number | string;
  pay: number;
  actualPay: number;
  isTotal?: boolean;
}
