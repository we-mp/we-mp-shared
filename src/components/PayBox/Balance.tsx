import getThousandText from '@/subtree/shared/src/libs/getThousandText';
import { Checkbox } from '@alifd/next';

export default function Balance({
  checked,
  disabled,
  onChange,
  balance,
}: {
  checked?: boolean;
  disabled?: boolean;
  onChange?: (payload: boolean) => void;
  balance?: number;
}) {
  return (
    <div className="mt-2.5">
      <article
        className={`flex items-center  rounded-md px-3 py-2 border border-gray-200/60  ${
          disabled ? 'bg-gray-50 opacity-50 cursor-not-allowed' : ''
        } ${checked ? 'border-indigo-500 bg-indigo-50' : 'bg-white cursor-pointer'}`}
        title={disabled ? '余额不足' : ''}
        onClick={() => {
          if (disabled) return;
          onChange?.(!checked);
        }}
      >
        <Checkbox className="" disabled={disabled} checked={checked} />
        <div className="pl-3 flex items-center justify-between mt-0.5 flex-grow">
          <span className={`text-xs ${checked ? 'text-gray-800 font-bold' : 'text-gray-600'}  `}>余额支付</span>
          <span className="block text-gray-400  scale-90  origin-left ml-1.5">{getThousandText(balance || 0)}元</span>
        </div>
      </article>
    </div>
  );
}
