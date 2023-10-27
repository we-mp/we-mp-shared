import QrCodeViewOrigin from '../QrCodeView';

export default function QrCodeView({
  info,
  src,
  payMethod,
}: {
  info?: string;
  src?: string;
  payMethod?: ['weChatPay'];
}) {
  return (
    <div className='mt-3  bg-white rounded-md p-4 pb-3  border border-gray-100'>
      <QrCodeViewOrigin className='border-none  mx-auto' src={src || ''} />

      {info && (
        <span className='text-gray-700 text-center  mt-3.5  bg-gray-100 rounded-full pl-2 pr-3 py-1 flex items-center w-max mx-auto'>
          <i className='ic-round md-info mr-1 opacity-20' />
          {info}
        </span>
      )}

      {payMethod?.find((item) => item === 'weChatPay') && (
        <ul className='text-center mt-4.5'>
          <li className='h-4 w-18 overflow-hidden inline-block'>
            <img
              className='h-full w-auto block'
              src='https://wx.gtimg.com/pay/img/common/logo.svg?v=20190327'
            />
          </li>
        </ul>
      )}
    </div>
  );
}
