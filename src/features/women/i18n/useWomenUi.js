import { useCallback } from 'react';
import { useLanguage } from '../../../hooks/useLanguage';
import { WOMEN_UI_EN } from './womenUi.en';
import { WOMEN_UI_HI } from './womenUi.hi';
import { WOMEN_UI_GU } from './womenUi.gu';

const CATALOGS = {
  en: WOMEN_UI_EN,
  hi: WOMEN_UI_HI,
  gu: WOMEN_UI_GU,
};

function resolvePath(obj, keys) {
  let current = obj;
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      return undefined;
    }
  }
  return current;
}

export function getWomenUiText(language, path, vars) {
  const keys = path.split('.');
  const active = CATALOGS[language] || WOMEN_UI_EN;
  let template = resolvePath(active, keys);
  if (template === undefined) {
    template = resolvePath(WOMEN_UI_EN, keys);
  }
  if (typeof template !== 'string') {
    return path;
  }
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, name) =>
    vars[name] !== undefined && vars[name] !== null ? String(vars[name]) : `{${name}}`
  );
}

export function useWomenUi() {
  const { language, setLanguage } = useLanguage();
  const wt = useCallback(
    (path, vars) => getWomenUiText(language, path, vars),
    [language]
  );
  return { language, setLanguage, wt };
}
