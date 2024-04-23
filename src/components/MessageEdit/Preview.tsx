import { Avatar, Image } from '@douyinfe/semi-ui';
import { IMessage } from './types';
import { DEFAULT_PIC, WE_AVATAR_DEFAULT_URL } from '../../assets/const';
import wechatEmojiPlus from 'wechat-emoji-plus';
import convertImgUrl from '../../libs/convertImgUrl';
import { CSSProperties, useState } from 'react';
import React from 'react';

interface IProps {
  width?: number;
  height?: number;
  className?: string;
  messageList?: IMessage[];
  target?: {
    nickname?: string;
  };
}

const wechatEmojiConvertHTML = (content: string) => {
  let newContent = content;
  const emojiList = content.match(/(\[(\w|[\u4e00-\u9fa5])+\])/g);
  if (!emojiList || emojiList.length <= 0) return newContent;
  emojiList.forEach((item) => {
    const emojiHTML = wechatEmojiPlus.getEmojiHTML(item, '');
    if (emojiHTML) {
      newContent = newContent.replace(item, emojiHTML);
    }
  });
  return newContent;
};

const TextMessage = ({ data }: { data: IMessage['text'] }) => {
  return (
    <div className="bg-white rounded text-gray-900 text-base px-3 py-2 relative max-w-71 w-max break-all whitespace-pre-wrap min-h-[40px]">
      {data?.content && (
        <>
          <span
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{
              __html: wechatEmojiConvertHTML(data.content),
            }}
          />
        </>
      )}
      <i className="bg-white w-2 h-2 rotate-45 absolute -left-1 top-4 -z-0" />
    </div>
  );
};

const ImageMessage = ({
  data,
}: {
  data: {
    link?: string;
  };
}) => {
  return (
    <Image
      width={146}
      className={`rounded-lg`}
      src={convertImgUrl(data.link)}
      preview={{ zIndex: 1001, src: data.link }}
    />
  );
};

const MiniProgramIcon = ({ className, style }: { className?: string; style?: CSSProperties }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1025 1024" className={` ${className}`} style={style}>
    <path
      fill="currentColor"
      d="M740.672 37.504c156.352 0 283.52 115.584 283.52 258.496 0 44.416-13.056 87.872-36.608 127.04-35.648 57.216-92.672 99.584-161.664 119.744a161.408 161.408 0 0 1-45.184 7.36 52.8 52.8 0 0 1-53.76-52.928c0-29.76 23.68-52.864 53.76-52.864 2.112 0 6.528 0 11.904-2.048 46.336-12.8 82.944-39.168 103.424-74.24 13.952-22.144 20.48-46.72 20.48-72.064 0-83.84-78.72-152.512-174.72-152.512a197.76 197.76 0 0 0-94.72 24.32c-50.816 28.544-80.896 76.16-80.896 128.192v443.904c0 89.984-50.752 172.672-134.848 219.328-45.184 25.408-96 38.272-147.712 38.272-156.288 0-283.52-115.648-283.52-258.56 0-44.352 13.12-87.872 36.608-127.04 35.648-57.216 92.736-99.584 161.664-119.68 19.328-5.312 32.384-7.36 45.184-7.36 30.272 0 53.824 23.36 53.824 52.864a52.8 52.8 0 0 1-53.76 52.928c-2.176 0-6.592 0-11.904 2.048-46.4 13.76-82.944 40.32-103.424 74.176-14.016 22.208-20.48 46.72-20.48 72.128 0 83.84 78.72 152.448 175.616 152.448A197.76 197.76 0 0 0 378.24 867.2c50.752-28.608 80.832-76.224 80.832-128.192V296.192c0-89.984 50.752-172.608 134.848-219.328a283.52 283.52 0 0 1 146.752-39.36z"
    />
  </svg>
);
const MiniProgramMessage = ({ data }: { data: IMessage['miniProgram'] }) => {
  return (
    <div
      className="bg-white rounded-md text-xs relative "
      style={{
        width: 462 / 2,
        // minHeight: 516 / 2,
      }}
    >
      <header className="px-2.5 pt-2.5 flex items-center">
        <img
          className=" bg-cover  w-4 h-4 rounded-full  bg-gray-50 mr-1.5"
          src={convertImgUrl(data?.appIcon)}
          referrerPolicy="no-referrer"
        />
        <span className="text-xs text-gray-400">{data?.appName || '小程序'}</span>
      </header>
      <div className="px-2.5 text-base text-gray-800 mt-1 whitespace-normal break-all leading-5 line-clamp-2 ">
        {data?.title}
      </div>
      <div className="px-2.5 mt-2">
        {data?.imgUrl ? (
          <img
            src={convertImgUrl(data.imgUrl)}
            className="w-full block object-cover "
            style={{ height: 170 }}
            referrerPolicy="no-referrer"
          />
        ) : (
          <div style={{ height: 170 }} className="flex flex-col justify-center items-center">
            <MiniProgramIcon className="w-8 h-8 text-gray-300" />
          </div>
        )}
      </div>
      <footer className="border-t border-gray-100 text-gray-500 flex items-center mx-2.5 py-1 mt-2">
        <MiniProgramIcon className="w-2.5 h-2.5 mr-1 -mt-0.5" style={{ color: '#7586DA' }} />
        小程序
      </footer>
      <i className="bg-white w-2 h-2 rotate-45 absolute -left-1 top-4 -z-0" />
    </div>
  );
};

const VideoMessage = ({
  data,
}: {
  data: {
    link?: string;
  };
}) => {
  return (
    <div
      className=" relative w-max cursor-pointer"
      onClick={() => {
        window.open(data.link);
      }}
    >
      <video src={data.link} className="max-w-[146px] object-contain block rounded-lg" />

      <i
        className="ic-round md-play_circle_outline w-10 h-10 rounded-full bg-black overflow-hidden bg-opacity-10 absolute! text-white  "
        style={{
          left: '50%',
          top: '50%',
          transform: 'translate(-50%,-50%)',
          fontSize: 56,
          lineHeight: '40px',
          textIndent: -8,
        }}
      />
    </div>
  );
};

const AudioMessage = ({ data }: { data: IMessage['audio'] }) => {
  const [isPlaying] = useState(false);
  return (
    <div
      className="bg-white rounded text-base px-3 py-2 relative max-w-71 w-max  min-h-[40px] flex items-center active:bg-gray-100 group"
      style={{
        width: 100,
      }}
      onClick={() => {
        data?.link && window.open(data.link);
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4 text-gray-800"
        viewBox="0 0 1024 1024"
        style={{
          transform: 'rotateY(180deg)',
        }}
      >
        <path
          fill="currentColor"
          d="m361.17 1008.5 97.466-86.109a602.391 602.391 0 0 1-78.57-84.433 543.372 543.372 0 0 1-59.065-96.629 511.302 511.302 0 0 1 0-443.112 550.167 550.167 0 0 1 59.112-96.629 589.591 589.591 0 0 1 78.523-84.293l-97.467-86.203C215.622 156.765 132.817 334.057 132.817 519.82c0 185.763 82.851 363.054 228.352 488.727v-.047z"
          className={isPlaying ? 'animate-pulse' : ''}
        />
        <path
          fill="currentColor"
          d="m563.223 822.365 93.091-87.505a314.787 314.787 0 0 1-71.633-100.166 299.287 299.287 0 0 1 0-245.295 316.51 316.51 0 0 1 71.633-100.119l-93.09-87.505a421.236 421.236 0 0 0 0 620.59zm328.89-310.318-131.63-124.09a168.495 168.495 0 0 0 0 248.226l131.63-124.136z"
          className={isPlaying ? 'animate-pulse' : ''}
        />
      </svg>
      <i className="bg-white w-2 h-2 rotate-45 absolute -left-1 top-4 -z-0 group-active:bg-gray-100" />
    </div>
  );
};

const NewsMessage = ({ data }: { data: IMessage['link'] }) => {
  return (
    <div className="px-3 py-2 max-w-[520px] bg-white rounded text-gray-900 text-base whitespace-pre-wrap break-all">
      <a href={data?.link}>
        {data?.title && (
          <div
            className="mb-0.5 w-[205px] text-sm text-gray-800 text-ellipsis overflow-hidden"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {data.title}
          </div>
        )}
        <div className="flex justify-between items-center min-h-14">
          <span
            className="w-[148px] min-h-14 text-sm text-gray-400 text-ellipsis overflow-hidden"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {data?.desc}
          </span>
          <i
            className="block w-12 h-12 bg-no-repeat bg-center bg-cover"
            style={{ backgroundImage: `url(${data?.imgUrl || DEFAULT_PIC})` }}
          />
        </div>
      </a>
    </div>
  );
};

export const MessageContent = ({ type, ...item }: IMessage) => {
  if (!type) return <>未知类型</>;

  if (type === 'text') {
    if (!item.text) return null;
    return <TextMessage data={{ content: '', ...item.text }} />;
  } else if (type === 'image') {
    if (!item.image) return null;
    return <ImageMessage data={item.image} />;
  } else if (type === 'miniProgram') {
    if (!item.miniProgram?.appid) return null;
    return <MiniProgramMessage data={item.miniProgram} />;
  } else if (type === 'video') {
    if (!item.video) return null;
    return <VideoMessage data={item.video} />;
  } else if (type === 'audio') {
    if (!item.audio) return null;
    return <AudioMessage data={item.audio} />;
  } else if (type === 'link') {
    if (!item.link) return null;
    return <NewsMessage data={item.link} />;
  }

  return <>暂不支持预览该消息类型</>;
};

function MessagePreview({ width = 207, height = 400, className, target, messageList = [] }: IProps) {
  const widthRadio = width / 414;

  return (
    <div
      className={`relative flex-shrink-0 rounded-lg bg-white overflow-hidden ${className}`}
      style={{
        width,
        height,
      }}
    >
      <div
        className="flex flex-col scale-50 origin-left-top bg-[#ededed]"
        style={{
          width: 414,
          height: height / widthRadio,
          transform: `scale(${widthRadio})`,
        }}
      >
        <header className="absolute z-10 top-0 py-2 w-full border-b bg-[#ededed] border-[#d5d5d5] text-[#181818]">
          <div className="flex items-center justify-center text-center min-h-[44px]">
            <div className="flex items-center justify-center text-[18px] text-center font-bold w-80 overflow-hidden ">
              <span className="block truncate">{target?.nickname || '未命名'}</span>
            </div>
          </div>
        </header>

        <div className="flex-grow pt-[60px] overflow-auto">
          {messageList.map((item, itemIdx) => (
            <article key={itemIdx}>
              <div className="flex my-5">
                <div className="pl-2.5">
                  <Avatar
                    src={WE_AVATAR_DEFAULT_URL}
                    shape={'square'}
                    style={{
                      width: 40,
                      height: 40,
                    }}
                  />
                </div>
                <div className="ml-3">
                  <span className="text-[#8C9098] mb-0.5 block">{target?.nickname}</span>
                  <MessageContent {...item} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

MessagePreview.MessageContent = MessageContent;

export default MessagePreview;
