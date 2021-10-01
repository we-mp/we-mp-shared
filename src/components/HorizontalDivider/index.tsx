import { Box, Container } from '@cool/cool-ui';
import React from 'react';
import { Axis, CrossAxisAlignment } from '../../const';

interface DividerPropsBase {
  color?: string;
  thickness?: number;
  indent?: number;
  endIndent?: number;
}

type DividerHozProps = DividerPropsBase & {
  height?: number;
};

export default ({ height = 18, color = '#edeff2', thickness = 1, indent = 0, endIndent = 0 }: DividerHozProps) => {
  return (
    <Container height={height}>
      <Box direction={Axis.horizontal} align={CrossAxisAlignment.center}>
        <Container width={indent} height={height} />
        <div style={{ flexGrow: 1 }}>
          <Container height={thickness} color={color} />
        </div>
        <Container width={endIndent} height={height} />
      </Box>
    </Container>
  );
};
