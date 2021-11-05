import React, { CSSProperties, PropsWithChildren } from 'react';

const TableText = ({
  opacity = 1,
  display = 'inline-block',
  fontSize,
  fontWeight,
  textAlign,
  children,
  style,
}: PropsWithChildren<{
  opacity?: number;
  display?: 'block' | 'inline-block';
  fontSize?: number;
  fontWeight?: CSSProperties['fontWeight'];
  textAlign?: CSSProperties['textAlign'];
  style?: CSSProperties;
}>) => {
  return (
    <span
      style={{
        display,
        opacity,
        fontSize,
        fontWeight,
        textAlign,
        ...style,
      }}
    >
      {children}
    </span>
  );
};
export default TableText;
