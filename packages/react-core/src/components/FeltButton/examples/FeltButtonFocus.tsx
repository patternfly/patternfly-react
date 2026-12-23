import { useRef } from 'react';
import { FeltButton, FeltButtonVariant, Flex } from '@rh-felt/react-core';

export const FeltButtonFocus: React.FunctionComponent = () => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <Flex columnGap={{ default: 'columnGapSm' }}>
      <FeltButton ref={buttonRef}>Target button</FeltButton>
      <FeltButton variant={FeltButtonVariant.secondary} onClick={() => buttonRef.current?.focus()}>
        Focus target button
      </FeltButton>
      <FeltButton variant={FeltButtonVariant.tertiary} tabIndex={-1}>
        Removed from tab order
      </FeltButton>
    </Flex>
  );
};
