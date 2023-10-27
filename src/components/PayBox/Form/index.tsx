import Item from './Item';
import Package from './Package';
import RadioBg from './RadioBg';
import RadioPackage from './RadioPackage';
import { InputNumber, RadioGroup, Radio } from '@douyinfe/semi-ui';

const Form = () => {};
Form.Item = Item;
Form.RadioBg = RadioBg;
Form.Package = Package;
Form.NumberInput = (props: {
  value: number;
  onChange: (payload: number) => void;
  min?: number;
  disabled?: boolean;
}) => {
  return <InputNumber precision={0} {...props} />;
};
Form.RadioPackage = RadioPackage;

const RadioButton = ({
  dataSource,
  value,
  onChange,
}: {
  dataSource: Array<{ label: string; value: string; icon?: string }>;
  value: string;
  onChange: (payload: string) => void;
}) => {
  return (
    <RadioGroup
      type="button"
      className="w-full"
      value={value}
      onChange={(e) => {
        onChange?.(e.target.value);
      }}
    >
      {dataSource.map((item) => {
        return (
          <Radio {...item} key={item.value}>
            <span
              className={`flex items-center justify-center ${value === item.value ? 'text-gray-800' : ''}`}
              style={{
                width: 82,
              }}
            >
              {item.icon && <i className={` mr-1 opacity-50 ${item.icon}`} />}

              {item.label}
            </span>
          </Radio>
        );
      })}
    </RadioGroup>
  );
};
Form.RadioButton = RadioButton;

export default Form;
