import React from 'react';

function EmptyContent() {
  return (
    <div className="flex flex-col justify-center items-center">
      <svg className="w-40 h-40 -ml-3" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M164.471 65.0583H47.0376V149.388H164.471V65.0583Z" fill="#A8C9DD" />
        <path d="M47.0376 65.0583V50.25H79.7418L88.2584 65.0583H47.0376Z" fill="#A8C9DD" />
        <path
          d="M133.508 115.779C149.557 115.779 162.567 102.769 162.567 86.7209C162.567 70.6724 149.557 57.6625 133.508 57.6625C117.46 57.6625 104.45 70.6724 104.45 86.7209C104.45 102.769 117.46 115.779 133.508 115.779Z"
          fill="#2254F4"
        />
        <path d="M118.867 85.7459L81.5752 70.8125L87.2918 110.575L118.867 85.7459Z" fill="black" />
        <path d="M164.554 149.717H47.1209L33.4834 87.9833H150.917L164.554 149.717Z" fill="#E2ECF7" />
      </svg>

      <div>
        <span className="textsm text-gray-500">暂无内容</span>
      </div>
    </div>
  );
}

export default EmptyContent;
