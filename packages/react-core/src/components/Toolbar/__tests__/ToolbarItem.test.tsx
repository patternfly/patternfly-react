import { render, screen } from '@testing-library/react';
import { ToolbarItem } from '../ToolbarItem';

describe('ToolbarItem', () => {
  it('should render with pf-m-overflow-container when isOverflowContainer is set', () => {
    render(
      <ToolbarItem data-testid="toolbaritem" isOverflowContainer>
        Test
      </ToolbarItem>
    );
    expect(screen.getByTestId('toolbaritem')).toHaveClass('pf-m-overflow-container');
  });

  describe('ToobarItem rowWrap', () => {
    const bps = ['default', 'sm', 'md', 'lg', 'xl', '2xl'];

    describe.each(bps)(`rowWrap at various breakpoints`, (bp) => {
      it(`should render with pf-m-wrap when rowWrap is set to wrap at ${bp}`, () => {
        render(
          <ToolbarItem data-testid="toolbaritem" rowWrap={{ [bp]: 'wrap' }}>
            Test
          </ToolbarItem>
        );
        const bpWrapClass = bp === 'default' ? 'pf-m-wrap' : `pf-m-wrap-on-${bp}`;

        expect(screen.getByTestId('toolbaritem')).toHaveClass(bpWrapClass);
      });

      it(`should render with pf-m-nowrap when rowWrap is set to nowrap at ${bp}`, () => {
        render(
          <ToolbarItem data-testid="toolbaritem" rowWrap={{ [bp]: 'nowrap' }}>
            Test
          </ToolbarItem>
        );
        const bpNoWrapClass = bp === 'default' ? 'pf-m-nowrap' : `pf-m-nowrap-on-${bp}`;
        expect(screen.getByTestId('toolbaritem')).toHaveClass(bpNoWrapClass);
      });
    });
  });

  const bps = ['default', 'md', 'lg', 'xl', '2xl'] as const;
  describe.each(bps)(`ToolbarItem visibilityAtHeight`, (bp) => {
    it(`Applies correct visible class at ${bp}`, () => {
      render(
        <ToolbarItem data-testid="toolbaritem" visibilityAtHeight={{ [bp]: 'visible' }}>
          Test
        </ToolbarItem>
      );

      if (bp !== 'default') {
        expect(screen.getByTestId('toolbaritem')).toHaveClass(`pf-m-visible-on-${bp}-height`);
      }
    });

    it(`Applies correct hidden class at ${bp}`, () => {
      render(
        <ToolbarItem data-testid="toolbaritem" visibilityAtHeight={{ [bp]: 'hidden' }}>
          Test
        </ToolbarItem>
      );

      const expectedClass = bp === 'default' ? 'pf-m-hidden' : `pf-m-hidden-on-${bp}-height`;
      expect(screen.getByTestId('toolbaritem')).toHaveClass(expectedClass);
    });
  });

  describe('ToolbarItem flexGrow', () => {
    const bps = ['default', 'sm', 'md', 'lg', 'xl', '2xl'];

    describe.each(bps)(`flexGrow at various breakpoints`, (bp) => {
      it(`should render with pf-m-flex-grow when flexGrow is set at ${bp}`, () => {
        render(
          <ToolbarItem data-testid="toolbaritem" flexGrow={{ [bp]: 'flexGrow' }}>
            Test
          </ToolbarItem>
        );
        const bpFlexGrowClass = bp === 'default' ? 'pf-m-flex-grow' : `pf-m-flex-grow-on-${bp}`;
        expect(screen.getByTestId('toolbaritem')).toHaveClass(bpFlexGrowClass);
      });
    });
  });

  describe('ToolbarItem widths', () => {
    it('should apply width CSS variable when widths prop is set', () => {
      render(
        <ToolbarItem data-testid="toolbaritem" widths={{ default: '200px' }}>
          Test
        </ToolbarItem>
      );
      const item = screen.getByTestId('toolbaritem');
      expect(item).toHaveStyle('--pf-v6-c-toolbar__item--Width: 200px');
    });

    it('should apply responsive width CSS variables when widths prop has breakpoint values', () => {
      render(
        <ToolbarItem data-testid="toolbaritem" widths={{ default: '100px', md: '200px', xl: '300px' }}>
          Test
        </ToolbarItem>
      );
      const item = screen.getByTestId('toolbaritem');
      expect(item).toHaveStyle({
        '--pf-v6-c-toolbar__item--Width': '100px',
        '--pf-v6-c-toolbar__item--Width-on-md': '200px',
        '--pf-v6-c-toolbar__item--Width-on-xl': '300px'
      });
    });
  });

  describe('ToolbarItem minWidths', () => {
    it('should apply the default minimum width', () => {
      render(<ToolbarItem data-testid="toolbaritem" minWidths={{ default: '150px' }} />);
      const item = screen.getByTestId('toolbaritem');
      expect(item).toHaveStyle('--pf-v6-c-toolbar__item--MinWidth: 150px');
      expect(item).not.toHaveAttribute('minwidths');
    });

    it('should apply responsive minimum widths', () => {
      render(<ToolbarItem data-testid="toolbaritem" minWidths={{ default: '150px', md: '200px', xl: '300px' }} />);
      expect(screen.getByTestId('toolbaritem')).toHaveStyle({
        '--pf-v6-c-toolbar__item--MinWidth': '150px',
        '--pf-v6-c-toolbar__item--MinWidth-on-md': '200px',
        '--pf-v6-c-toolbar__item--MinWidth-on-xl': '300px'
      });
    });

    it('should preserve widths and inline styles alongside minWidths', () => {
      render(
        <ToolbarItem
          data-testid="toolbaritem"
          widths={{ default: '250px' }}
          minWidths={{ default: '150px' }}
          style={{ padding: '8px' }}
        />
      );
      expect(screen.getByTestId('toolbaritem')).toHaveStyle({
        '--pf-v6-c-toolbar__item--Width': '250px',
        '--pf-v6-c-toolbar__item--MinWidth': '150px',
        padding: '8px'
      });
    });

    it('should leave the minimum width unset when minWidths is omitted', () => {
      render(<ToolbarItem data-testid="toolbaritem" />);
      expect(screen.getByTestId('toolbaritem').style.getPropertyValue('--pf-v6-c-toolbar__item--MinWidth')).toBe('');
    });
  });
});
