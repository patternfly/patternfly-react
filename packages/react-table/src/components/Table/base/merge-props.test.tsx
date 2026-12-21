import { isValidElement } from 'react';
import { mergeProps } from './merge-props';

// mergeProps combines the props returned by the cell transforms used in Td and Th
// (sortable, selectable, cellWidth, cellActions, ...)
describe('mergeProps', () => {
  test('ignores empty prop collections', () => {
    expect(mergeProps(null, { id: 'a' }, null, undefined)).toEqual({ id: 'a' });
  });

  test('later values override earlier ones', () => {
    expect(mergeProps({ component: 'td', isVisible: false }, { component: 'th' })).toEqual({
      component: 'th',
      isVisible: false
    });
  });

  test('undefined values do not override earlier ones', () => {
    expect(mergeProps({ id: 'a' }, { id: undefined })).toEqual({ id: 'a' });
  });

  test('joins class names', () => {
    expect(mergeProps({ className: 'a' }, null, { className: 'b' }, { className: 'c' }).className).toBe('a b c');
  });

  test('merges styles', () => {
    expect(mergeProps({ style: { color: 'red' } }, { style: { paddingRight: 0 } }).style).toEqual({
      color: 'red',
      paddingRight: 0
    });
  });

  test('keeps single children', () => {
    const { children } = mergeProps(null, { className: 'a' }, { children: <button>toggle</button> });
    expect(isValidElement(children)).toBe(true);
    expect(children.type).toBe('button');
  });

  test('nests later children inside earlier children', () => {
    const { children } = mergeProps(null, { children: <div>outer</div> }, { children: <span>inner</span> });
    expect(children.type).toBe('div');
    expect(children.props.children.type).toBe('span');
  });

  test('falsy children do not become an object', () => {
    // compoundExpand returns `children: false` when isOpen is undefined
    expect(mergeProps(null, { className: 'a', children: false }).children).toBeFalsy();
  });
});
