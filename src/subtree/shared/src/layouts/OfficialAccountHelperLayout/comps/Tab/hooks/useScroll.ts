import { useRef, useState } from 'react';
import { usePersistFn, useUnmount } from 'cool-hooks';

export default () => {
  const listScrollRef = useRef<HTMLDivElement>(null);
  const [scrollLeftList, setScrollLeftList] = useState<Array<{ id: string; left: number }>>([]);
  const [isReachLeft, setIsReachLeft] = useState(true);
  const [isReachRight, setIsReachRight] = useState(false);

  const searchIdDom = usePersistFn((dom: Element, callback: (payload?: { id: string; left: number }) => void) => {
    if (dom.getAttributeNames().indexOf('data-id') > -1) {
      let resultDom: Element | null = dom;
      const result = {
        id: resultDom.getAttribute('data-id')!,
        left: resultDom.getClientRects()[0].left,
      };
      resultDom = null;
      callback(result);
      return;
    }

    for (let i = 0, len = dom.children.length; i < len; i += 1) {
      searchIdDom(dom.children[i], callback);
    }
  });

  const initScrollLeftList = usePersistFn((length: number) => {
    if (!listScrollRef.current) return;
    const resultList: Array<{ id: string; left: number }> = [];
    searchIdDom(listScrollRef.current, (payload) => {
      if (!payload) return;
      resultList.push(payload);
      if (resultList.length >= length) {
        setScrollLeftList(resultList);
      }
    });
  });

  const handleScroll = usePersistFn((e: React.UIEvent<HTMLElement>) => {
    const { clientWidth, scrollLeft, scrollWidth } = e.currentTarget;

    setIsReachRight(clientWidth + scrollLeft >= scrollWidth);
    setIsReachLeft(scrollLeft === 0);
  });

  // const getScrollItemClientX = usePersistFn((position: [number, number]) => {
  //   if (!listScrollRef.current) return;
  //   if (listScrollRef.current.childElementCount < position[0] + 1) return;
  //   if (listScrollRef.current.childNodes[position[0]].childNodes.length < position[1] + 2) return;

  //   let clientX = 0;
  //   listScrollRef.current.childNodes.forEach((item, index) => {
  //     if (index >= position[0]) return;
  //     clientX += item?.firstChild?.parentElement?.clientWidth ?? 0;
  //   });

  //   listScrollRef.current.childNodes[position[0]].childNodes.forEach((item, index) => {
  //     if (index >= position[1] + 1) return;
  //     clientX += item?.firstChild?.parentElement?.clientWidth ?? 0;
  //   });

  //   return clientX;
  // });

  // const handleScrollSome = usePersistFn((clickX: number) => {
  //   if (!listScrollRef.current) return;
  //   const { clientWidth, scrollLeft, scrollWidth } = listScrollRef.current;
  //   let left = 0;

  //   if (clickX < clientWidth / 2) {
  //     const diffValue = scrollLeft - (clientWidth / 2 - clickX);
  //     left = diffValue < 0 ? 0 : diffValue;
  //   } else {
  //     const diffValue = scrollLeft + clickX - clientWidth / 2;
  //     left = diffValue >= scrollWidth ? scrollWidth - clientWidth : diffValue;
  //   }

  //   listScrollRef.current.scroll({
  //     top: 0,
  //     left,
  //     behavior: 'smooth',
  //   });
  // });

  const handleScrollSome = usePersistFn((id: number) => {
    if (!listScrollRef.current) return;
    const { clientWidth } = listScrollRef.current;
    const scrollLeftItem = scrollLeftList.find((item) => Number(item.id) === id);
    const clickX = scrollLeftItem ? scrollLeftItem.left : 0;
    const left = clickX - clientWidth / 2;

    listScrollRef.current.scroll({
      top: 0,
      left,
      behavior: 'smooth',
    });
  });

  const handleScrollNext = usePersistFn(() => {
    if (!listScrollRef.current) return;
    const { clientWidth, scrollLeft, scrollWidth } = listScrollRef.current;

    const diffValue = scrollWidth - clientWidth;
    const left = scrollLeft + (diffValue >= 100 ? 100 : diffValue);

    listScrollRef.current.scroll({
      top: 0,
      left,
      behavior: 'smooth',
    });
  });

  const handleScrollBack = usePersistFn(() => {
    if (!listScrollRef.current) return;

    const { scrollLeft } = listScrollRef.current;
    const left = scrollLeft - (scrollLeft >= 100 ? 100 : scrollLeft);

    listScrollRef.current.scroll({
      top: 0,
      left,
      behavior: 'smooth',
    });
  });

  useUnmount(() => {
    // @ts-ignore ref.Current
    listScrollRef.current = null;
  });

  return {
    listScrollRef,
    isReachLeft,
    isReachRight,
    initScrollLeftList,
    handleScrollNext,
    handleScrollBack,
    handleScrollSome,
    handleScroll,
  };
};
