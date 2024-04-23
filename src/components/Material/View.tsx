import { useSize } from 'ahooks';
import MessagePreview from '../MessageEdit/Preview';
import { IMaterialInsertReq } from '../../services/Material';

import { useMemo, useRef } from 'react';
import React from 'react';

type IRecord = Omit<IMaterialInsertReq, 'name'>;

interface IViewProps {
  record: IRecord;
  baseOn: 'width' | 'height';
  maxScale?: number;
  top?: number;
  left?: number;
  className?: string;
  taskSpace?: boolean;
}

export const View = ({ record, baseOn, maxScale = 1, top, left, className, taskSpace }: IViewProps) => {
  const ref = useRef(null);
  const size = useSize(ref);
  const containRef = useRef<HTMLDivElement | null>(null);
  const containSize = useSize(containRef);

  const hasSize = useMemo(() => containSize?.[baseOn] && size?.[baseOn], [size?.[baseOn], containSize?.[baseOn]]);

  const scale = useMemo(() => {
    if (!size?.[baseOn] || !containSize?.[baseOn]) return maxScale;
    return Math.min((size[baseOn] - 24) / containSize[baseOn], maxScale);
  }, [size?.[baseOn], containSize?.[baseOn]]);

  const style = useMemo(() => {
    const offset = 12;
    if (!taskSpace) return {};
    if (!scale) return {};
    if (!size?.[baseOn] || !containSize?.[baseOn]) return {};

    return {
      height: containSize!.height * scale + (baseOn === 'width' ? offset * 2 : 0),
      width: containSize!.width * scale + (baseOn === 'height' ? offset * 2 : 0),
    };
  }, [taskSpace, scale, size?.[baseOn], containSize]);

  return (
    <div className={`w-full h-full relative  overflow-hidden ${className || ''} `} ref={ref}>
      <div
        className={`absolute origin-top-left transition-opacity ${hasSize ? 'opacity-100' : 'opacity-0'}`}
        style={{
          left: left || '50%',
          top: top || '50%',
          transform: `scale(${scale}) translate(${left ? 0 : '-50%'},${top ? 0 : '-50%'})  `,
        }}
        ref={containRef}
      >
        <MessagePreview.MessageContent {...record} name="" type={record.type} />
      </div>
      <div style={style} />
    </div>
  );
};

type IViewElementProps = Omit<IViewProps, 'baseOn'> & {
  baseOn?: 'width' | 'height';
};

const TextView = ({ record, taskSpace, className }: { record: IRecord; taskSpace?: boolean; className?: string }) => {
  return (
    <View
      record={record}
      baseOn="width"
      maxScale={0.8}
      top={12}
      left={12}
      taskSpace={taskSpace}
      className={className}
    />
  );
};

const ImageView = (props: IViewElementProps) => {
  return <View {...props} baseOn={props.baseOn || 'height'} />;
};

const MiniProgramView = (props: IViewElementProps) => {
  return <View {...props} baseOn={props.baseOn || 'height'} />;
};

const VideoView = (props: IViewElementProps) => {
  return <View {...props} baseOn={props.baseOn || 'height'} />;
};

const AudioView = (props: IViewElementProps) => {
  return <View {...props} baseOn={props.baseOn || 'height'} />;
};

const NewsView = (props: IViewElementProps) => {
  return <View {...props} baseOn={props.baseOn || 'width'} />;
};

export function getView({ type }: { type: string }) {
  return {
    text: TextView,
    image: ImageView,
    miniProgram: MiniProgramView,
    video: VideoView,
    audio: AudioView,
    link: NewsView,
  }[type];
}
