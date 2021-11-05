/* eslint-disable @typescript-eslint/indent */
declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.module.less' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare namespace CoolStore {
  export type SetState<STATE> = (callback: (draft: STATE) => void) => void;

  export interface Dispatch<State> {
    [prop: string]: (setState: SetState<State>, ...args: any[]) => void;
  }
  export interface Store<State, Dispatcher extends Dispatch<State>> {
    initialState: State;
    dispatcher?: Dispatcher;
  }
}

type RemoveFirstFromTuple<T extends any[]> = T['length'] extends 0
  ? []
  : ((...b: T) => void) extends (a, ...b: infer I) => void
  ? I
  : [];

type OptionalPropertyNames<T> = { [K in keyof T]-?: {} extends { [P in K]: T[K] } ? K : never }[keyof T];

type SpreadProperties<L, R, K extends keyof L & keyof R> = { [P in K]: L[P] | Exclude<R[P], undefined> };

type Id<T> = T extends infer U ? { [K in keyof U]: U[K] } : never;

type SpreadTwo<L, R> = Id<
  Pick<L, Exclude<keyof L, keyof R>> &
    Pick<R, Exclude<keyof R, OptionalPropertyNames<R>>> &
    Pick<R, Exclude<OptionalPropertyNames<R>, keyof L>> &
    SpreadProperties<L, R, OptionalPropertyNames<R> & keyof L>
>;

type Spread<A extends readonly [...any]> = A extends [infer L, ...infer R] ? SpreadTwo<L, Spread<R>> : unknown;

type SpreadConst<A extends readonly [...any]> = A extends readonly [infer L, ...infer R]
  ? SpreadTwo<L, Spread<R>>
  : unknown;

type UnionToIntersection<T> = (T extends any ? (x: T) => any : never) extends (x: infer R) => any ? R : never;

interface IResponse<T> {
  code: number;
  data: T;
  message: string;
}

interface IPage<T> {
  page: number;
  pageSize: number;
  total: number;
  last: boolean;
  list: T[];
}

interface IPaginatedParams {
  current: number;
  pageSize: number;
  sorter?: {
    field: string;
    order: 'desc' | 'asc' | 'default';
  };
  filters?: any;
}

// function mixinStore<T extends Array<{ initialState: any }>>(storeArray: T) {
//   const a = storeArray.map((item) => item.initialState);
//   const b = a.reduce((prev, current) => ({ ...prev, ...current })) as UnionToIntersection<T[number]['initialState']>;

//   return {
//     b,
//   };
// }

// const storeArray = [
//   planInfoStore,
//   baseStore,
//   targetOfficialAccountStore,
//   postStateStore,
//   formStateStore,
//   accruedNumInfoStore,
// ];

// const store = mixinStore(storeArray);
