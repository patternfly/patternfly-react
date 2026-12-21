import { render, screen } from '@testing-library/react';
import { JumpLinks } from '../JumpLinks';
import { JumpLinksItem } from '../JumpLinksItem';
import { JumpLinksList } from '../JumpLinksList';

test('simple jumplinks', () => {
  const { asFragment } = render(
    <JumpLinks>
      <JumpLinksItem href="#">Inactive section</JumpLinksItem>
      <JumpLinksItem href="#" isActive>
        Active section
      </JumpLinksItem>
      <JumpLinksItem href="#">Inactive section</JumpLinksItem>
    </JumpLinks>
  );
  expect(asFragment()).toMatchSnapshot();
});

test('jumplinks centered', () => {
  const { asFragment } = render(
    <JumpLinks isCentered>
      <JumpLinksItem href="#">Inactive section</JumpLinksItem>
      <JumpLinksItem href="#" isActive>
        Active section
      </JumpLinksItem>
      <JumpLinksItem href="#">Inactive section</JumpLinksItem>
    </JumpLinks>
  );
  expect(asFragment()).toMatchSnapshot();
});

test('jumplinks with label', () => {
  const { asFragment } = render(
    <JumpLinks isCentered label="Jump to section">
      <JumpLinksItem href="#">Inactive section</JumpLinksItem>
      <JumpLinksItem href="#" isActive>
        Active section
      </JumpLinksItem>
      <JumpLinksItem href="#">Inactive section</JumpLinksItem>
    </JumpLinks>
  );
  expect(asFragment()).toMatchSnapshot();
});

test('vertical with label', () => {
  const { asFragment } = render(
    <JumpLinks isVertical alwaysShowLabel label="Jump to section">
      <JumpLinksItem href="#">Inactive section</JumpLinksItem>
      <JumpLinksItem href="#" isActive>
        Active section
      </JumpLinksItem>
      <JumpLinksItem href="#">Inactive section</JumpLinksItem>
    </JumpLinks>
  );
  expect(asFragment()).toMatchSnapshot();
});

test('expandable vertical with subsection', () => {
  const { asFragment } = render(
    <JumpLinks isVertical label="Jump to section" expandable={{ default: 'expandable' }}>
      <JumpLinksItem href="#">Inactive section</JumpLinksItem>
      <JumpLinksItem href="#">
        Section with active subsection
        <JumpLinksList>
          <JumpLinksItem href="#" isActive>
            Active subsection
          </JumpLinksItem>
          <JumpLinksItem href="#">Inactive subsection</JumpLinksItem>
          <JumpLinksItem href="#">Inactive subsection</JumpLinksItem>
        </JumpLinksList>
      </JumpLinksItem>
      <JumpLinksItem href="#">Inactive section</JumpLinksItem>
      <JumpLinksItem href="#">Inactive section</JumpLinksItem>
    </JumpLinks>
  );
  expect(asFragment()).toMatchSnapshot();
});

// Revamped tests begin here

const jumpLinksItems = (
  <>
    <JumpLinksItem href="#">Inactive section</JumpLinksItem>
    <JumpLinksItem href="#" isActive>
      Active section
    </JumpLinksItem>
    <JumpLinksItem href="#">Inactive section</JumpLinksItem>
  </>
);

const expandableJumpLinksItems = (
  <>
    <JumpLinksItem href="#">Inactive section</JumpLinksItem>
    <JumpLinksItem href="#">
      Section with active subsection
      <JumpLinksList>
        <JumpLinksItem href="#" isActive>
          Active subsection
        </JumpLinksItem>
        <JumpLinksItem href="#">Inactive subsection</JumpLinksItem>
        <JumpLinksItem href="#">Inactive subsection</JumpLinksItem>
      </JumpLinksList>
    </JumpLinksItem>
    <JumpLinksItem href="#">Inactive section</JumpLinksItem>
    <JumpLinksItem href="#">Inactive section</JumpLinksItem>
  </>
);

test('renders label be default', () => {
  render(<JumpLinks label="Jump to section">{jumpLinksItems}</JumpLinks>);
  expect(screen.getByText(/Jump to section/i)).toBeTruthy();
});

test('does not render label when alwaysShowLabel is false', () => {
  render(
    <JumpLinks label="Jump to section" alwaysShowLabel={false}>
      {jumpLinksItems}
    </JumpLinks>
  );
  expect(screen.queryByText(/Jump to section/i)).toBeFalsy();
});

test('uses aria-labelledby over aria-label when label and alwaysShowLabel are passed in', () => {
  render(<JumpLinks label="Jump to section">{expandableJumpLinksItems}</JumpLinks>);
  const navigation = screen.getByRole('navigation', { name: /Jump to section/i });
  expect(navigation).toHaveAttribute('aria-labelledby');
  expect(navigation).not.toHaveAttribute('aria-label');
});

test('uses aria-labelledby over aria-label when expandable is passed in', () => {
  render(<JumpLinks expandable={{ default: 'expandable' }}>{expandableJumpLinksItems}</JumpLinks>);
  const navigation = screen.getByRole('navigation', { name: /Toggle jump links/i });
  expect(navigation).toHaveAttribute('aria-labelledby');
  expect(navigation).not.toHaveAttribute('aria-label');
});

test('random id is used with aria-labelledby by default in expandable case', () => {
  render(<JumpLinks expandable={{ default: 'expandable' }}>{expandableJumpLinksItems}</JumpLinks>);
  const navigation = screen.getByRole('navigation', { name: /Toggle jump links/i });
  expect(navigation).toHaveAttribute('aria-labelledby');
  expect(navigation.getAttribute('aria-labelledby')).toBeTruthy();
});

test('random id is used with aria-labelledby by default in label case', () => {
  render(
    <JumpLinks label="Jump to section" alwaysShowLabel>
      {expandableJumpLinksItems}
    </JumpLinks>
  );
  const navigation = screen.getByRole('navigation', { name: /Jump to section/i });
  expect(navigation).toHaveAttribute('aria-labelledby');
  expect(navigation.getAttribute('aria-labelledby')).toBeTruthy();
});

test('custom labelId is used with aria-labelledby when it is passed in in expandable case', () => {
  render(
    <JumpLinks labelId="custom-id" expandable={{ default: 'expandable' }}>
      {expandableJumpLinksItems}
    </JumpLinks>
  );
  const navigation = screen.getByRole('navigation', { name: /Toggle jump links/i });
  expect(navigation).toHaveAttribute('aria-labelledby', 'custom-id');
});

test('custom labelId is used with aria-labelledby when it is passed in in label case', () => {
  render(
    <JumpLinks label="Jump to section" labelId="custom-id" alwaysShowLabel>
      {expandableJumpLinksItems}
    </JumpLinks>
  );
  const navigation = screen.getByRole('navigation', { name: /Jump to section/i });
  expect(navigation).toHaveAttribute('aria-labelledby', 'custom-id');
});

test('uses aria-label instead of aria-labelledby by default', () => {
  render(<JumpLinks aria-label="Custom aria label">{jumpLinksItems}</JumpLinks>);
  const navigation = screen.getByRole('navigation', { name: /Custom aria label/i });
  expect(navigation).toHaveAttribute('aria-label', 'Custom aria label');
  expect(navigation).not.toHaveAttribute('aria-labelledby');
});

test('uses aria-label instead of aria-labelledby when label is provided but alwaysShowLabel is false', () => {
  render(
    <JumpLinks label="Jump to section" aria-label="Custom aria label" alwaysShowLabel={false}>
      {jumpLinksItems}
    </JumpLinks>
  );
  const navigation = screen.getByRole('navigation', { name: /Custom aria label/i });
  expect(navigation).toHaveAttribute('aria-label', 'Custom aria label');
  expect(navigation).not.toHaveAttribute('aria-labelledby');
});

test('aria-labelledby is used with provided labelId even when aria-label is also provided in expandable case', () => {
  render(
    <JumpLinks labelId="custom-id" aria-label="Custom aria label" expandable={{ default: 'expandable' }}>
      {expandableJumpLinksItems}
    </JumpLinks>
  );
  const navigation = screen.getByRole('navigation');
  expect(navigation).toHaveAttribute('aria-labelledby', 'custom-id');
  expect(navigation).not.toHaveAttribute('aria-label');
});

test('aria-labelledby is used with provided labelId even when aria-label is also provided in label case', () => {
  render(
    <JumpLinks labelId="custom-id" aria-label="Custom aria label" label="Jump to section">
      {jumpLinksItems}
    </JumpLinks>
  );
  const navigation = screen.getByRole('navigation');
  expect(navigation).toHaveAttribute('aria-labelledby', 'custom-id');
  expect(navigation).not.toHaveAttribute('aria-label');
});

test('does not throw error when there is a label passed in"', () => {
  const warnMock = jest.fn() as any;
  global.console = { warn: warnMock } as any;
  render(
    <JumpLinks alwaysShowLabel label="Jump to section">
      {jumpLinksItems}
    </JumpLinks>
  );
  expect(warnMock).not.toHaveBeenCalled();
});

test('does not throw error when there is an aria-label passed in"', () => {
  const warnMock = jest.fn() as any;
  global.console = { warn: warnMock } as any;
  render(
    <JumpLinks alwaysShowLabel aria-label="Jump to section">
      {jumpLinksItems}
    </JumpLinks>
  );
  expect(warnMock).not.toHaveBeenCalled();
});

test('throws error when no label or ariaLabel are passed in', () => {
  const warnMock = jest.fn() as any;
  global.console = { warn: warnMock } as any;
  render(<JumpLinks alwaysShowLabel>{jumpLinksItems}</JumpLinks>);
  expect(warnMock).toHaveBeenCalled();
});

test('does not throw error when there is a toggleAriaLabel and expandable prop passed in', () => {
  const warnMock = jest.fn() as any;
  global.console = { warn: warnMock } as any;
  render(
    <JumpLinks label="Jump to section" toggleAriaLabel="Jump to section" expandable={{ default: 'expandable' }}>
      {expandableJumpLinksItems}
    </JumpLinks>
  );
  expect(warnMock).not.toHaveBeenCalled();
});

test('does not throw error when there is an aria-label and expandable prop passed in', () => {
  const warnMock = jest.fn() as any;
  global.console = { warn: warnMock } as any;
  render(
    <JumpLinks aria-label="Jump to section" expandable={{ default: 'expandable' }}>
      {expandableJumpLinksItems}
    </JumpLinks>
  );
  expect(warnMock).not.toHaveBeenCalled();
});

test('throws error when there is no toggle aria-label or aria-label but expandable is passed in', () => {
  const warnMock = jest.fn() as any;
  global.console = { warn: warnMock } as any;
  render(
    <JumpLinks expandable={{ default: 'expandable' }} toggleAriaLabel="">
      {expandableJumpLinksItems}
    </JumpLinks>
  );
  expect(warnMock).toHaveBeenCalled();
});

test('does not warn when label is blank but default toggle label is used in expandable case', () => {
  const warnMock = jest.fn() as any;
  global.console = { warn: warnMock } as any;
  render(
    <JumpLinks label="   " expandable={{ default: 'expandable' }}>
      {expandableJumpLinksItems}
    </JumpLinks>
  );
  expect(warnMock).not.toHaveBeenCalled();
});

test('warns and omits toggle aria-label when label and toggleAriaLabel are blank in expandable case', () => {
  const warnMock = jest.fn() as any;
  global.console = { warn: warnMock } as any;
  render(
    <JumpLinks label="   " toggleAriaLabel="   " expandable={{ default: 'expandable' }}>
      {expandableJumpLinksItems}
    </JumpLinks>
  );
  expect(warnMock).toHaveBeenCalled();
  expect(screen.getByRole('button')).not.toHaveAttribute('aria-label');
});

test('uses consumer aria-labelledby over aria-label and internal label id', () => {
  render(
    <>
      <span id="external-label">External label</span>
      <JumpLinks
        label="Jump to section"
        labelId="custom-id"
        aria-label="Custom aria label"
        aria-labelledby="external-label"
      >
        {jumpLinksItems}
      </JumpLinks>
    </>
  );
  const navigation = screen.getByRole('navigation', { name: /External label/i });
  expect(navigation).toHaveAttribute('aria-labelledby', 'external-label');
  expect(navigation).not.toHaveAttribute('aria-label');
});

test('does not warn when consumer aria-labelledby is provided without a label', () => {
  const warnMock = jest.fn() as any;
  global.console = { warn: warnMock } as any;
  render(
    <>
      <span id="external-label">External label</span>
      <JumpLinks aria-labelledby="external-label">{jumpLinksItems}</JumpLinks>
    </>
  );
  expect(warnMock).not.toHaveBeenCalled();
});

test('warns when label is not rendered and no aria-label or aria-labelledby is provided', () => {
  const warnMock = jest.fn() as any;
  global.console = { warn: warnMock } as any;
  render(
    <JumpLinks label={<span>Jump to section</span>} alwaysShowLabel={false}>
      {jumpLinksItems}
    </JumpLinks>
  );
  const navigation = screen.getByRole('navigation');
  expect(navigation).not.toHaveAttribute('aria-label');
  expect(navigation).not.toHaveAttribute('aria-labelledby');
  expect(warnMock).toHaveBeenCalled();
});

test('empty aria-labelledby falls back to aria-label', () => {
  render(
    <>
      <span id="external-label">External label</span>
      <JumpLinks aria-label="Custom aria label" aria-labelledby="">
        {jumpLinksItems}
      </JumpLinks>
    </>
  );
  const navigation = screen.getByRole('navigation', { name: /Custom aria label/i });
  expect(navigation).toHaveAttribute('aria-label', 'Custom aria label');
  expect(navigation).not.toHaveAttribute('aria-labelledby');
});

test('consumer aria-labelledby wins in expandable case', () => {
  render(
    <>
      <span id="external-label">External label</span>
      <JumpLinks
        labelId="custom-id"
        aria-label="Custom aria label"
        aria-labelledby="external-label"
        expandable={{ default: 'expandable' }}
      >
        {expandableJumpLinksItems}
      </JumpLinks>
    </>
  );
  const navigation = screen.getByRole('navigation', { name: /External label/i });
  expect(navigation).toHaveAttribute('aria-labelledby', 'external-label');
  expect(navigation).not.toHaveAttribute('aria-label');
});

test('applies consumer aria-labelledby to both the nav and the list', () => {
  render(
    <>
      <span id="external-label">External label</span>
      <JumpLinks aria-label="Custom aria label" aria-labelledby="external-label">
        {jumpLinksItems}
      </JumpLinks>
    </>
  );
  const navigation = screen.getByRole('navigation', { name: /External label/i });
  const list = screen.getByRole('list');
  expect(navigation).toHaveAttribute('aria-labelledby', 'external-label');
  expect(navigation).toHaveAttribute('aria-label', 'Custom aria label');
  expect(list).toHaveAttribute('aria-labelledby', 'external-label');
  expect(list).toHaveAttribute('aria-label', 'Custom aria label');
});

test('whitespace-only aria-labelledby falls back to aria-label', () => {
  render(
    <>
      <span id="external-label">External label</span>
      <JumpLinks aria-label="Custom aria label" aria-labelledby="   ">
        {jumpLinksItems}
      </JumpLinks>
    </>
  );
  const navigation = screen.getByRole('navigation', { name: /Custom aria label/i });
  expect(navigation).toHaveAttribute('aria-label', 'Custom aria label');
  expect(navigation).not.toHaveAttribute('aria-labelledby');
});

test('trims a padded aria-labelledby value', () => {
  render(
    <>
      <span id="external-label">External label</span>
      <JumpLinks aria-labelledby="  external-label  ">{jumpLinksItems}</JumpLinks>
    </>
  );
  const navigation = screen.getByRole('navigation', { name: /External label/i });
  expect(navigation).toHaveAttribute('aria-labelledby', 'external-label');
  expect(navigation).not.toHaveAttribute('aria-label');
});

test('empty aria-label is treated as absent', () => {
  const warnMock = jest.fn() as any;
  global.console = { warn: warnMock } as any;
  render(<JumpLinks aria-label="">{jumpLinksItems}</JumpLinks>);
  const navigation = screen.getByRole('navigation');
  expect(navigation).not.toHaveAttribute('aria-label');
  expect(navigation).not.toHaveAttribute('aria-labelledby');
  expect(warnMock).toHaveBeenCalled();
});

test('falls back to string label when aria-label is blank', () => {
  render(
    <JumpLinks label="Sections" alwaysShowLabel={false} aria-label="">
      {jumpLinksItems}
    </JumpLinks>
  );
  const navigation = screen.getByRole('navigation');
  expect(navigation).toHaveAttribute('aria-label', 'Sections');
});

test('keeps aria-label as fallback alongside consumer aria-labelledby', () => {
  render(
    <>
      <span id="external-label">External label</span>
      <JumpLinks aria-label="Custom aria label" aria-labelledby="external-label">
        {jumpLinksItems}
      </JumpLinks>
    </>
  );
  const navigation = screen.getByRole('navigation', { name: /External label/i });
  expect(navigation).toHaveAttribute('aria-labelledby', 'external-label');
  expect(navigation).toHaveAttribute('aria-label', 'Custom aria label');
});

test('whitespace-only aria-label is treated as absent', () => {
  const warnMock = jest.fn() as any;
  global.console = { warn: warnMock } as any;
  render(<JumpLinks aria-label="   ">{jumpLinksItems}</JumpLinks>);
  const navigation = screen.getByRole('navigation');
  expect(navigation).not.toHaveAttribute('aria-label');
  expect(navigation).not.toHaveAttribute('aria-labelledby');
  expect(warnMock).toHaveBeenCalled();
});

test('whitespace-only label warns when no other accessible name is provided', () => {
  const warnMock = jest.fn() as any;
  global.console = { warn: warnMock } as any;
  render(<JumpLinks label="   ">{jumpLinksItems}</JumpLinks>);
  const navigation = screen.getByRole('navigation');
  expect(navigation).not.toHaveAttribute('aria-label');
  expect(navigation).not.toHaveAttribute('aria-labelledby');
  const list = screen.getByRole('list');
  expect(list).not.toHaveAttribute('aria-labelledby');
  expect(warnMock).toHaveBeenCalled();
});
