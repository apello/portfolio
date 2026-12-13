'use client';

import { useEffect, useRef, useState } from 'react';

export default function ExperienceContents({ sections }) {
  const [activeId, setActiveId] = useState('');
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => {
    const ids = sections.flatMap(section => [section.id, ...(section.children || []).map(child => child.id)]);
    let frame;

    function updateActive() {
      frame = undefined;
      const header = document.querySelector('.site-header');
      const toggle = document.querySelector('.contents-toggle');
      const threshold = (header?.getBoundingClientRect().height || 0) + (toggle?.getBoundingClientRect().height || 0) + 24;
      let current = '';
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= threshold) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = ids[ids.length - 1];
      }
      setActiveId(current);
    }

    function scheduleUpdate() {
      if (frame === undefined) frame = requestAnimationFrame(updateActive);
    }

    updateActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [sections]);

  function handleKeyDown(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      buttonRef.current?.focus();
    }
  }

  return <aside className="experience-contents" onKeyDown={handleKeyDown}>
    <div className="experience-contents-inner">
      <button ref={buttonRef} className="contents-toggle" type="button" aria-expanded={open} aria-controls="experience-contents-list" onClick={() => setOpen(!open)}>
        <span>On this page</span>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
          {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 5h14M3 10h14M3 15h14" />}
        </svg>
      </button>
      <nav id="experience-contents-list" className={`contents-nav${open ? ' is-open' : ''}`} aria-label="On this page">
        <p className="contents-heading">On this page</p>
        <ul>
          {sections.map(section => <li key={section.id}>
            <a href={`#${section.id}`} aria-current={activeId === section.id ? 'location' : undefined} onClick={() => setOpen(false)}>{section.label}</a>
            {section.children && <ul>{section.children.map(child => <li key={child.id}>
              <a href={`#${child.id}`} aria-current={activeId === child.id ? 'location' : undefined} onClick={() => setOpen(false)}>{child.label}</a>
            </li>)}</ul>}
          </li>)}
        </ul>
      </nav>
    </div>
  </aside>;
}
