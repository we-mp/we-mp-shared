// import dayjs from 'dayjs';
// import { history } from 'ice';
// import { Dialog, Loading } from '@cool/cool-ui';
// import React, { useMemo, useState } from 'react';
// import dayjsDuration from 'dayjs/plugin/duration';
// import { useInterval, useMount, usePersistFn, useUpdateEffect } from 'cool-hooks';

// import services from '@/services';
// import { IPushPlanExecuteInfo } from '@/subtree/shared/src/models/PushPlan';

// // Libs

// import useParamsId from '@/subtree/shared/src/hooks/useParamsId';
// import catchAndShowError from '@/subtree/shared/src/libs/catchAndShowError';

// import styles from './index.module.scss';
// import getThousandText from '@/subtree/shared/src/libs/getThousandText';

// dayjs.extend(dayjsDuration);

// const NormalContainer = ({
//   process = '0.00',
//   actualNum,
//   accruedNum,
//   lastTimeText,
// }: {
//   process: string;
//   actualNum: number;
//   accruedNum: number;
//   lastTimeText: string;
// }) => {
//   return (
//     <div className={styles.Container}>
//       <div className={styles.Progress}>
//         <i
//           className={styles.ProgressLine}
//           style={{
//             width: `${process}%`,
//           }}
//         />
//       </div>
//       <footer className={styles.Footer}>
//         <p className={styles.FooterLeft}>
//           <span
//             className={styles.FooterText}
//             style={{
//               fontWeight: 500,
//               minWidth: '34px',
//             }}
//           >
//             {process}%
//           </span>
//           • {getThousandText(actualNum)} / {getThousandText(accruedNum)}
//         </p>
//         <p className={styles.FooterRight}>
//           预计剩余时间：
//           <span
//             className={styles.FooterText}
//             style={{
//               fontWeight: 500,
//               minWidth: '50px',
//               textAlign: 'right',
//             }}
//           >
//             {lastTimeText}
//           </span>
//         </p>
//       </footer>
//     </div>
//   );
// };

// const DetailContainer = ({ list }: { list: IPushPlanExecuteInfo['officialInfoList'] }) => {
//   return (
//     <div className={`${styles.Container} ${styles.Detail}`}>
//       {list.map((item) => (
//         <article key={item.officialName} className={styles.Article}>
//           <div className={styles.ArticleLeft}>
//             <div className={styles.ArticleInfo}>
//               <span className={styles.ArticleInfoLeft}>
//                 <i className={styles.ArticleAvatar} />
//                 <b className={styles.ArticleName}>{item.officialName}</b>
//               </span>
//               <span className={styles.ArticlePercent}>90%</span>
//             </div>
//             <div className={styles.Progress}>
//               <i
//                 className={styles.ProgressLine}
//                 style={{
//                   width: '20%',
//                 }}
//               />
//             </div>
//           </div>
//           <div className={styles.ArticleRight}>
//             <span
//               className={styles.ArticleRightText}
//               style={{
//                 margin: '0 4px 0 0',
//               }}
//             >
//               {item.actualNum}
//             </span>
//             / 155,812 • 预计剩余{''}
//             <span
//               className={styles.ArticleRightText}
//               style={{
//                 minWidth: '60px',
//                 textAlign: 'right',
//                 margin: '0 0 0 4px',
//               }}
//             >
//               20分钟3秒
//             </span>
//           </div>
//         </article>
//       ))}
//     </div>
//   );
// };

// function PushingInfo() {
//   const [mode, setMode] = useState<'normal' | 'detail'>('normal');
//   const [id] = useParamsId();
//   const [state, setState] = useState<IPushPlanExecuteInfo>({
//     accruedNum: 0,
//     actualNum: 0,
//     pushTime: 0,
//     executeTime: 0,
//     officialInfoList: [],
//     process: 0,
//     lastTime: 0,
//     status: 'pushing',
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const [process, setProcess] = useState('0.00');
//   const [durationInfo, setDurationInfo] = useState<dayjsDuration.Duration>(() => dayjs.duration(0));
//   const [interval, setInterval] = useState<null | number>(null);

//   const lastTimeText = useMemo(() => {
//     const minutes = durationInfo.minutes();
//     const seconds = durationInfo.seconds();
//     return `${minutes >= 0 ? minutes : 0}分${seconds >= 0 ? seconds : 0}秒`;
//   }, [durationInfo]);

//   const initData = usePersistFn(
//     async (
//       id: number,
//       {
//         needLoading = true,
//       }: {
//         needLoading?: boolean;
//       } = {},
//     ) => {
//       if (id <= 0) return;

//       needLoading && setIsLoading(true);
//       try {
//         const { data } = await services.plan.getExecuteInfo(id);
//         setProcess(data.process.toFixed(2));
//         setState(data);
//         setDurationInfo(dayjs.duration(data.lastTime));
//       } catch (err) {
//         catchAndShowError(err);
//       } finally {
//         needLoading && setIsLoading(false);
//       }
//     },
//   );

//   const reloadData = usePersistFn(() => {
//     initData(id);
//   });

//   // STEP: 间隔更新
//   useInterval(
//     () => {
//       initData(id, { needLoading: false });
//     },
//     interval,
//     { immediate: true },
//   );

//   useUpdateEffect(() => {
//     if (state.status !== 'planning') {
//       Dialog.confirm({
//         title: '计划推送完成，是否刷新页面',
//         onOk: () => {
//           history.go(0);
//         },
//       });
//       setInterval(null);
//     }
//   }, [state.status]);

//   useUpdateEffect(() => {
//     initData(id);
//   }, [id]);

//   useMount(() => {
//     const handler = async () => {
//       await initData(id);
//       setInterval(3000);
//     };

//     handler();
//   });

//   return (
//     <Loading
//       style={{
//         display: 'block',
//       }}
//       visible={isLoading}
//     >
//       <div className={styles.Info}>
//         <header className={styles.Header}>
//           <b className={styles.Title}>正在推送中</b>
//           <div className={styles.HeaderInfo}>
//             <ul className={styles.AvatarList}>
//               {state.officialInfoList.map((item) => (
//                 <li
//                   key={item.officialName}
//                   className={styles.AvatarItem}
//                   style={{
//                     backgroundImage: `url(${item.headImageUrl})`,
//                   }}
//                 />
//               ))}
//             </ul>
//             <ul className={styles.Controller}>
//               {/* <li
//                 className={`${styles.ControllerBtn} ${
//                   mode === 'normal' ? styles.ControllerBtnFold : styles.ControllerBtnUnFold
//                 }`}
//                 onClick={() => {
//                   setMode(mode === 'normal' ? 'detail' : 'normal');
//                 }}
//               /> */}
//               <li className={`${styles.ControllerBtn} ${styles.ControllerBtnRefresh}`} onClick={reloadData} />
//             </ul>
//           </div>
//         </header>
//         {mode === 'normal' ? (
//           <NormalContainer
//             process={process}
//             accruedNum={state.accruedNum}
//             actualNum={state.actualNum}
//             lastTimeText={lastTimeText}
//           />
//         ) : (
//           <DetailContainer list={state.officialInfoList} />
//         )}
//       </div>
//     </Loading>
//   );
// }

// export default PushingInfo;
