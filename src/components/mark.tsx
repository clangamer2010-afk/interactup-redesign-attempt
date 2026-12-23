/** InteractUp's two speech bubbles, redrawn as a solid shape so it survives small sizes and glass. */
export const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 104 90"><defs><mask id="iu-back"><rect width="104" height="90" fill="#fff"/><ellipse cx="42" cy="36" rx="41.5" ry="36.5" fill="#000"/></mask><mask id="iu-dots"><rect width="104" height="90" fill="#fff"/><circle cx="26" cy="36" r="5" fill="#000"/><circle cx="42" cy="36" r="5" fill="#000"/><circle cx="58" cy="36" r="5" fill="#000"/></mask></defs><g mask="url(#iu-back)" fill="currentColor"><ellipse cx="68" cy="50" rx="34" ry="29"/><path d="M76 74 L99 88 L93 62 Z"/></g><g mask="url(#iu-dots)" fill="currentColor"><ellipse cx="42" cy="36" rx="36" ry="31"/><path d="M11 50 L5 74 L34 64 Z"/></g></svg>`;

export function Mark({ className }: { className?: string }) {
  return <span aria-hidden className={className} dangerouslySetInnerHTML={{ __html: MARK_SVG.replace("<svg ", '<svg width="100%" height="100%" ') }} />;
}
