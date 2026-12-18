const actual = jest.requireActual<typeof import('../util')>('../util');

export const getUniqueId = () => 'unique_id_mock';

// Keep the real implementation so Popper's pending timers are actually cancelled.
export const clearTimeouts = actual.clearTimeouts;

export const getLanguageDirection = () => 'ltr';
