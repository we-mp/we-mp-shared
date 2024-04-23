import { Icon } from '@alifd/next';
import React from 'react';

function MaterialChooseBtn({ onClick }: { onClick?: () => void }) {
  return (
    <div
      className="bg-white bg-opacity-60 border  border-gray-200 border-opacity-70 rounded-md  py-2 w-16 h-16 text-center flex items-center justify-center flex-col text-gray-500 cursor-pointer hover:bg-gray-50"
      onClick={onClick}
    >
      <Icon type="detail" className="mb-1.5 text-gray-200" />
      <div>素材库</div>
    </div>
  );
}

export default MaterialChooseBtn;
