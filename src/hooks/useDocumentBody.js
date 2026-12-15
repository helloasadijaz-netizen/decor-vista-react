import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useDocumentBody({ title, description, bodyClass, bodyClassName }) {
  const { pathname, hash } = useLocation();
  const effectiveClass = bodyClassName || bodyClass || '';

  useEffect(() => {
    document.title = title;
    document.body.className = effectiveClass ? `decor-vista-body ${effectiveClass}` : 'decor-vista-body';

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }
  }, [title, description, effectiveClass]);

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      const timer = window.setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          const top = target.getBoundingClientRect().top + window.pageYOffset - 85;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash]);
}
