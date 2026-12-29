/** Optional authoring tools require a development build and an explicit URL flag. */
export function developerToolsEnabled(development, search = '') {
  return development === true && typeof search === 'string'
    && new URLSearchParams(search).get('devTools') === '1';
}
