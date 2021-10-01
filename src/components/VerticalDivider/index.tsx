import { Box, Container } from '@cool/cool-ui';
import React from 'react';
import { CrossAxisAlignment } from '../../const';

interface DividerPropsBase {
  color?: string;
  thickness?: number;
  indent?: number;
  endIndent?: number;
}

type DividerVerProps = DividerPropsBase & {
  width?: number;
  height?: number; // 由于Web表现高度需要自己设置
};

export default ({
  color = '#edeff2',
  thickness = 1,
  indent = 0,
  endIndent = 0,
  width = 18,
  height = 14,
}: DividerVerProps) => {
  return (
    <Container width={width} height={height}>
      <Box align={CrossAxisAlignment.center}>
        <Container height={indent} />
        <div style={{ flexGrow: 1 }}>
          <Container width={thickness} color={color} height={height} />
        </div>
        <Container height={endIndent} />
      </Box>
    </Container>
  );
};
