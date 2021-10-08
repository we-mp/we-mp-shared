import { useDebounceFn, useUnmount } from 'cool-hooks';
import { useRef, useEffect } from 'react';
import getScrollableParent from '../libs/getScrollableParent';

function handleScrollMethod(e: Event, { offsetY = 0 }: { offsetY?: number }) {
  let ele = e.target as Element | null;
  if (e.target === document) {
    ele = (e.target as Document).documentElement;
  }

  if (!ele) return;
  const currentScroll = ele.scrollTop;

  let doms: HTMLCollectionOf<Element> | null = document.getElementsByClassName('scroll-view-item');
  let currentElement: Element | null = null;
  for (let index = doms.length - 1; index >= 0; index--) {
    const element = doms[index];
    const elementOffsetTop = (element as HTMLElement).offsetTop;

    if (elementOffsetTop - 1 + offsetY < currentScroll) {
      currentElement = element;
      break;
    }
  }

  doms = null;
  ele = null;

  return currentElement?.getAttribute('data-scroll-key');
}

export default ({ offsetY = 0, handleKeyChange }: { handleKeyChange: (key: string) => void; offsetY?: number }) => {
  const domRef = useRef<HTMLDivElement | null>(null);
  const scrollDomRef = useRef<Element | Document | null>(null);

  const { run: handleScroll } = useDebounceFn(
    (e: Event) => {
      const scrollKey = handleScrollMethod(e, { offsetY });
      if (scrollKey) {
        handleKeyChange(scrollKey);
      }
    },
    {
      wait: 50,
    },
  );

  useEffect(() => {
    if (domRef.current) {
      let dom: Element | null = getScrollableParent(domRef.current);
      scrollDomRef.current = dom === document.body ? document : dom;
      dom = null;
    }
  }, [domRef]);

  useEffect(() => {
    scrollDomRef.current?.removeEventListener('scroll', handleScroll);
    scrollDomRef.current?.addEventListener('scroll', handleScroll);
  }, [handleScroll, scrollDomRef]);

  useUnmount(() => {
    domRef.current?.removeEventListener('scroll', handleScroll);
    scrollDomRef.current = null;
    domRef.current = null;
  });

  return {
    domRef,
  };
};
