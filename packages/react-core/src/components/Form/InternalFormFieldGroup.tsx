import styles from '@patternfly/react-styles/css/components/Form/form';
import { css } from '@patternfly/react-styles';
import { FormFieldGroupToggle } from './FormFieldGroupToggle';
import type { FormFieldGroupHeaderProps } from './FormFieldGroupHeader';
import { useSSRSafeId } from '../../helpers';
import { useHasAnimations } from '../../helpers';
import { IS_INERT } from '../../helpers/inert';

export interface InternalFormFieldGroupProps extends Omit<React.HTMLProps<HTMLDivElement>, 'label' | 'onToggle'> {
  /** Anything that can be rendered as form field group content. */
  children?: React.ReactNode;
  /** Additional classes added to the form field group. */
  className?: string;
  /** Form field group header. */
  header: React.ReactElement<FormFieldGroupHeaderProps>;
  /** Flag indicating if the field group is expandable */
  isExpandable?: boolean;
  /** Flag indicate if the form field group is expanded. Modifies the card to be expandable. */
  isExpanded?: boolean;
  /** Function callback called when user clicks toggle button */
  onToggle?: () => void;
  /** Aria-label to use on the form field group toggle button */
  toggleAriaLabel?: string;
  /** Flag indicating whether an expandable form field group has animations. This will always render
   * nested field group content rather than dynamically rendering them. This prop will be removed in
   * the next breaking change release in favor of defaulting to always-rendered items.
   */
  hasAnimations?: boolean;
}

export const InternalFormFieldGroup: React.FunctionComponent<InternalFormFieldGroupProps> = ({
  children,
  className,
  header,
  isExpandable,
  isExpanded,
  onToggle,
  toggleAriaLabel,
  hasAnimations: hasAnimationsProp,
  ...props
}: InternalFormFieldGroupProps) => {
  const toggleId = useSSRSafeId('form-field-group-toggle');
  const hasAnimations = useHasAnimations(hasAnimationsProp);
  const headerTitleText = header ? header.props.titleText : null;
  if (isExpandable && !toggleAriaLabel && !headerTitleText) {
    // eslint-disable-next-line no-console
    console.error(
      'FormFieldGroupExpandable:',
      'toggleAriaLabel or the titleText prop of FormFieldGroupHeader is required to make the toggle button accessible'
    );
  }
  return (
    <div
      className={css(
        styles.formFieldGroup,
        isExpanded && isExpandable && styles.modifiers.expanded,
        hasAnimations && isExpandable && styles.modifiers.expandable,
        className
      )}
      role="group"
      {...(headerTitleText && { 'aria-labelledby': `${header.props.titleText.id}` })}
      {...props}
    >
      {isExpandable && (
        <FormFieldGroupToggle
          onToggle={onToggle}
          isExpanded={isExpanded}
          aria-label={toggleAriaLabel}
          toggleId={toggleId}
          {...(headerTitleText && { 'aria-labelledby': `${header.props.titleText.id} ${toggleId}` })}
        />
      )}
      {header && header}
      {(!isExpandable || (isExpandable && isExpanded) || (hasAnimations && isExpandable)) && (
        <div
          className={css(styles.formFieldGroupBody)}
          {...(hasAnimations && isExpandable && !isExpanded && { inert: IS_INERT })}
        >
          {children}
        </div>
      )}
    </div>
  );
};
InternalFormFieldGroup.displayName = 'InternalFormFieldGroup';
