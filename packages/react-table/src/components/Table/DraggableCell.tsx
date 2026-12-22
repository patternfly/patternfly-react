import RhUiGripVerticalFillIcon from '@rh-felt/react-icons/dist/esm/icons/rh-ui-grip-vertical-fill-icon';
import { FeltButton, FeltButtonVariant } from '@rh-felt/react-core/dist/esm/components/FeltButton';

export interface DraggableCellProps {
  id: string;
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  'aria-label'?: string;
}

export const DraggableCell: React.FunctionComponent<DraggableCellProps> = ({
  className,
  onClick,
  'aria-label': ariaLabel,
  id,
  ...props
}: DraggableCellProps) => (
  <FeltButton
    id={id}
    variant={FeltButtonVariant.ghost}
    className={className}
    type="button"
    aria-label={ariaLabel || `Draggable row draggable button`}
    onClick={onClick}
    {...props}
    icon={<RhUiGripVerticalFillIcon />}
  />
);

DraggableCell.displayName = 'DraggableCell';
