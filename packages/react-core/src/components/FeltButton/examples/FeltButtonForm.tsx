import { FeltButton, Flex } from '@rh-felt/react-core';

export const FeltButtonForm: React.FunctionComponent = () => (
  <form onSubmit={(event) => event.preventDefault()}>
    <Flex columnGap={{ default: 'columnGapSm' }}>
      <FeltButton type="submit">Submit</FeltButton>
      <FeltButton type="reset">Reset</FeltButton>
      <FeltButton>Default</FeltButton>
    </Flex>
  </form>
);
