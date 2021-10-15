const isScrollable = function (ele: Element) {
  const hasScrollableContent = ele.scrollHeight > ele.clientHeight;

  const overflowYStyle = window.getComputedStyle(ele).overflowY;
  const isOverflowHidden = overflowYStyle.indexOf('hidden') !== -1;

  return hasScrollableContent && !isOverflowHidden;
};

export default function getScrollableParent(ele: Element): Element {
  if (!ele || ele === document.body) {
    return document.body;
  }

  if (isScrollable(ele)) {
    return ele;
  }

  if (!ele.parentNode) {
    return document.body;
  }

  return getScrollableParent(ele.parentNode);
}
