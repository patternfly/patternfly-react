import { FeltButton, FeltButtonDisplay } from '@rh-felt/react-core';

export const FeltButtonInline: React.FunctionComponent = () => (
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.{' '}
    <FeltButton display={FeltButtonDisplay.inline}>
      This is long button text that wraps inline with the text around it.
    </FeltButton>{' '}
    Sed hendrerit nisi in cursus maximus. Ut malesuada nisi turpis, in condimentum velit elementum non.
  </p>
);
