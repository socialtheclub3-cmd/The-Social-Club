import { getLangFromPath, localizePath } from './i18nRouting';

export const FREE_AUDIT_EVENT = 'tsc_select_free_audit';
export const FREE_AUDIT_STORAGE_KEY = 'tsc_preselect_free_audit';

export function goToFreeAuditForm(e?: React.MouseEvent) {
  if (e) e.preventDefault();
  if (typeof window === 'undefined') return;

  const { pathname } = window.location;
  const lang = getLangFromPath(pathname);
  const homePath = localizePath('/', lang);
  const isOnHome = pathname === homePath || pathname === `${homePath}/`;

  if (!isOnHome) {
    sessionStorage.setItem(FREE_AUDIT_STORAGE_KEY, '1');
    window.location.href = `${homePath}#contact`;
    return;
  }

  window.dispatchEvent(new Event(FREE_AUDIT_EVENT));
  const target = document.getElementById('contact');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
