/**
 * merge-props.js
 *
 * Forked from reactabular-table version 8.14.0
 * https://github.com/reactabular/reactabular/tree/v8.14.0/packages/reactabular-table/src
 */
import { cloneElement } from 'react';
import { css } from '@patternfly/react-styles';

/**
 * Merges prop collections left to right. Props are flat, so a shallow merge
 * suffices, except for:
 * - className: concatenated
 * - style: shallowly merged
 * - children: when both are set, the later children are nested inside the earlier element
 * Undefined values don't override earlier ones.
 *
 * @param {any} props - Props
 */
export function mergeProps(...props: any) {
  const merged: any = {};

  for (const prop of props) {
    if (!prop) {
      continue;
    }

    for (const key of Object.keys(prop)) {
      const value = prop[key];

      if (key === 'className') {
        merged.className = css(merged.className, value);
      } else if (key === 'style') {
        merged.style = { ...merged.style, ...value };
      } else if (key === 'children') {
        merged.children =
          merged.children && value ? cloneElement(merged.children, { children: value }) : value || merged.children;
      } else if (value !== undefined) {
        merged[key] = value;
      }
    }
  }

  return merged;
}
