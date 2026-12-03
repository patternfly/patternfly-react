// Felt design tokens. Load first so the cascade layer order is established.
import './felt-tokens/global.css';
// Felt modes and densities override base tokens via data-felt-mode/data-felt-density.
import './felt-tokens/modes/glass.css';
import './felt-tokens/modes/high-contrast.css';
import './felt-tokens/density/compact.css';
import './felt-tokens/density/spacious.css';

// React-specific CSS
import '@rh-felt/react-styles/src/css/components/Table/inline-edit.css'; // inline-edit extension styles
import '@rh-felt/react-styles/src/css/layouts/Toolbar/toolbar.css';
import '@rh-felt/react-styles/src/css/components/Popper/Popper.css';
import '@rh-felt/react-styles/src/css/components/FeltButton/felt-button.css'; // not in @rh-felt/styles/patternfly.css

// Global theme CSS
import '@patternfly/documentation-framework/global.css';

// Patternfly
import '@rh-felt/styles/patternfly.css';

// Utilities
import '@rh-felt/styles/patternfly-addons.css';

// Charts
import '@rh-felt/styles/patternfly-charts.css';

// Opt into Felt modes/densities in the docs with query params, e.g.
//   /components/feltbutton?felt-mode=glass&felt-density=compact
// Felt modes: glass, high-contrast. Felt densities: compact, spacious.
// Use `default` (or omit) to clear an axis.
// Guard against the docs prerender shim, which defines window/documentElement
// without setAttribute or location.search.
const feltRoot = typeof document !== 'undefined' ? document.documentElement : undefined;
const feltSearch = typeof window !== 'undefined' && window.location ? window.location.search : '';

if (feltRoot && typeof feltRoot.setAttribute === 'function' && typeof feltRoot.removeAttribute === 'function') {
  const feltParams = new URLSearchParams(feltSearch || '');
  const applyFeltAttribute = (param, attribute) => {
    const value = feltParams.get(param);

    if (!value || value === 'default') {
      feltRoot.removeAttribute(attribute);
    } else {
      feltRoot.setAttribute(attribute, value);
    }
  };

  applyFeltAttribute('felt-mode', 'data-felt-mode');
  applyFeltAttribute('felt-density', 'data-felt-density');
}
