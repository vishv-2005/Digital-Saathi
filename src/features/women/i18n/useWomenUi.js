import { useCallback } from 'react';
import { useLanguage } from '../../../hooks/useLanguage';
import { getWomenUiText } from './womenUiText.js';

export { getWomenUiText };

export function useWomenUi() {
  const { language, setLanguage } = useLanguage();
  const wt = useCallback(
    (path, vars) => getWomenUiText(language, path, vars),
    [language]
  );
  return { language, setLanguage, wt };
}
