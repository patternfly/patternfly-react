import { Fragment } from 'react';
import { FeltButton, FeltButtonVariant } from '@rh-felt/react-core/dist/esm/components/FeltButton';
import RhUiEditFillIcon from '@rh-felt/react-icons/dist/esm/icons/rh-ui-edit-fill-icon';
import RhMicronsCheckmarkIcon from '@rh-felt/react-icons/dist/esm/icons/rh-microns-checkmark-icon';
import RhMicronsCloseIcon from '@rh-felt/react-icons/dist/esm/icons/rh-microns-close-icon';
import { OnRowEdit } from './TableTypes';
import inlineStyles from '@rh-felt/react-styles/css/components/InlineEdit/inline-edit';
import { css } from '@rh-felt/react-styles';

export interface EditColumnProps {
  name?: string;
  className?: string;
  onClick?: OnRowEdit;
  editing?: boolean;
  valid?: boolean;
  saveAriaLabel: string;
  cancelAriaLabel: string;
  editAriaLabel: string;
}

export const EditColumn: React.FunctionComponent<EditColumnProps> = ({
  onClick = null,
  /* eslint-disable @typescript-eslint/no-unused-vars */
  className = '',
  editing,
  valid,
  /* eslint-enable @typescript-eslint/no-unused-vars */
  saveAriaLabel,
  cancelAriaLabel,
  editAriaLabel,
  ...props
}: EditColumnProps) => (
  <Fragment>
    <div className={css(inlineStyles.inlineEditGroup, inlineStyles.modifiers.iconGroup, 'pf-m-action-group')}>
      <div className={css(inlineStyles.inlineEditAction)}>
        <FeltButton
          aria-label={saveAriaLabel}
          {...props}
          onClick={(e) => onClick(e, 'save')}
          variant={FeltButtonVariant.ghost}
          icon={<RhMicronsCheckmarkIcon />}
        />
      </div>
      <div className={css(inlineStyles.inlineEditAction)}>
        <FeltButton
          aria-label={cancelAriaLabel}
          {...props}
          onClick={(e) => onClick(e, 'cancel')}
          variant={FeltButtonVariant.ghost}
          icon={<RhMicronsCloseIcon />}
        />
      </div>
    </div>
    <div className={css(inlineStyles.inlineEditAction, inlineStyles.modifiers.enableEditable)}>
      <FeltButton
        aria-label={editAriaLabel}
        {...props}
        onClick={(e) => onClick(e, 'edit')}
        variant={FeltButtonVariant.ghost}
        icon={<RhUiEditFillIcon />}
      />
    </div>
  </Fragment>
);
EditColumn.displayName = 'EditColumn';
