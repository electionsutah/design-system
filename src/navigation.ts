/** Preserve native new-tab, download, and modified-click behavior. */
export function followLink(event: MouseEvent, href: string, navigate?: (href: string) => void) {
  if (!navigate || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const anchor = event.currentTarget as HTMLAnchorElement;
  if (anchor.target && anchor.target !== '_self' || anchor.hasAttribute('download')) return;
  event.preventDefault();
  navigate(href);
}
