import RhUiQuestionMarkCircleIcon from '@rh-felt/react-icons/dist/esm/icons/rh-ui-question-mark-circle-icon';
import { css } from '@rh-felt/react-styles';
import styles from '@rh-felt/react-styles/css/components/Table/table';
import { Tooltip, TooltipProps } from '@rh-felt/react-core/dist/esm/components/Tooltip';
import { Popover, PopoverProps } from '@rh-felt/react-core/dist/esm/components/Popover';
import { FeltButton, FeltButtonVariant } from '@rh-felt/react-core/dist/esm/components/FeltButton';
import { TableText } from './TableText';

export interface ColumnHelpWrapperProps {
  /**
   * The header cell that is wrapped
   */
  children: React.ReactNode;
  /**
   * The information that is presented in the tooltip/popover
   */
  info: React.ReactNode;
  /**
   * Optional classname to add to the tooltip/popover
   */
  className?: string;
  /**
   * The info variant
   */
  variant?: 'tooltip' | 'popover';
  /**
   * Additional props forwarded to the Popover component
   */
  popoverProps?: Omit<PopoverProps, 'bodyContent'>;
  /**
   * Additional props forwarded to the tooltip component
   */
  tooltipProps?: Omit<TooltipProps, 'content'>;
  /**
   * Aria label of the info button
   */
  ariaLabel?: string;
}

export const HeaderCellInfoWrapper: React.FunctionComponent<ColumnHelpWrapperProps> = ({
  children,
  info,
  className,
  variant = 'tooltip',
  popoverProps,
  tooltipProps,
  ariaLabel
}: ColumnHelpWrapperProps) => (
  <div className={css(styles.tableColumnHelp, className)}>
    {typeof children === 'string' ? <TableText>{children}</TableText> : children}
    <span className={css(styles.tableColumnHelpAction)}>
      {variant === 'tooltip' ? (
        <Tooltip content={info} {...tooltipProps}>
          <FeltButton
            variant={FeltButtonVariant.ghost}
            hasNoPadding
            aria-label={ariaLabel || (typeof info === 'string' && info) || 'More info'}
            icon={<RhUiQuestionMarkCircleIcon />}
          />
        </Tooltip>
      ) : (
        <Popover bodyContent={info} {...popoverProps}>
          <FeltButton
            variant={FeltButtonVariant.ghost}
            hasNoPadding
            aria-label={ariaLabel || (typeof info === 'string' && info) || 'More info'}
            icon={<RhUiQuestionMarkCircleIcon />}
          />
        </Popover>
      )}
    </span>
  </div>
);
HeaderCellInfoWrapper.displayName = 'HeaderCellInfoWrapper';
