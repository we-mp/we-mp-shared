import { withField, Input } from '@douyinfe/semi-ui';
import { InputProps } from '@douyinfe/semi-ui/lib/es/input';
import { useMemoizedFn } from 'ahooks';
import { useRef, useState } from 'react';

function SemiInput({ value, onChange, ...props }: InputProps) {
  const refIsComposition = useRef(false);
  const [compositionValue, setCompositionValue] = useState<string | undefined>('');

  const triggerValueCallback: typeof onChange = useMemoizedFn((newValue, e) => {
    if (onChange && newValue !== value) {
      onChange(newValue, e);
    }
  });

  const compositionHandler = useMemoizedFn((e: any) => {
    refIsComposition.current = e.type !== 'compositionend';

    if (!refIsComposition.current) {
      setCompositionValue(undefined);
      triggerValueCallback(e.target.value, e);
    }
  });

  return (
    <Input
      {...props}
      value={compositionValue || value || ''}
      onCompositionStart={(e) => {
        props.onCompositionStart?.(e);
        compositionHandler(e);
      }}
      onCompositionUpdate={(e) => {
        props.onCompositionUpdate?.(e);
        compositionHandler(e);
      }}
      onCompositionEnd={(e) => {
        props.onCompositionEnd?.(e);
        compositionHandler(e);
      }}
      onChange={(value, e) => {
        const newValue = e.target.value;
        if (!refIsComposition.current) {
          compositionValue && setCompositionValue(undefined);
          triggerValueCallback(newValue, e);
        } else {
          refIsComposition.current = false;
          setCompositionValue(newValue);
        }
      }}
    />
  );
}

export default withField(SemiInput);
