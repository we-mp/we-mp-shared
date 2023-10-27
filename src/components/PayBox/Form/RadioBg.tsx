import { IPackage } from '../interface';

export default function RadioBg({
  dataSource,
  onChange,
  value,
}: {
  dataSource?: IPackage[];
  onChange?: (payload: number) => void;
  value?: number;
}) {
  return (
    <>
      {dataSource?.map((item) => {
        const isActive = item.id === value;
        return (
          <div
            key={item.id}
            className={`rounded-md overflow-hidden w-36 relative inline-block border  cursor-pointer  mr-4 ${
              isActive ? 'border-transparent' : ' opacity-20 invert border-gray-500'
            }`}
            onClick={() => {
              onChange?.(item.id);
            }}
          >
            <span
              className=' block h-10   bg-no-repeat bg-center '
              style={{
                backgroundColor: item.id === value ? item.bgColor : '#000',
                backgroundSize: item.bgSize,
                backgroundImage: `url(${item.bgImage})`,
              }}
            />
            {isActive && (
              <i className='ic-round md-done bg-gradient-to-br from-black/15 absolute -right-2 -bottom-2 w-8 h-8 leading-6.5 text-white rounded-full pl-1.5 text-base ' />
            )}
          </div>
        );
      })}
    </>
  );
}
