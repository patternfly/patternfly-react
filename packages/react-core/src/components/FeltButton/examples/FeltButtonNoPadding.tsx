import { FeltButton, FeltButtonVariant } from '@rh-felt/react-core';
import RhUiQuestionMarkCircleIcon from '@rh-felt/react-icons/dist/esm/icons/rh-ui-question-mark-circle-icon';

export const FeltButtonNoPadding: React.FunctionComponent = () => (
  <p>
    For when a ghost icon button is placed inline with text{' '}
    <FeltButton
      variant={FeltButtonVariant.ghost}
      hasNoPadding
      aria-label="More info"
      icon={<RhUiQuestionMarkCircleIcon />}
    />
    .
  </p>
);
