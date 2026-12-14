'use client';

import { useEffect, useId, useRef, useState } from 'react';

function sectionIds(sections) {
  return sections.flatMap(section => [section.id, ...sectionIds(section.children || [])]);
}

function ContentsItems({ sections, activeId, onSelect }) {
  return <ul>{sections.map(section => <li key={section.id}>
    <a href={`#${encodeURIComponent(section.id)}`} aria-current={activeId === section.id ? 'location' : undefined} onClick={onSelect}>{section.label}</a>
    {section.children?.length > 0 && <ContentsItems sections={section.children} activeId={activeId} onSelect={onSelect} />}
  </li>)}</ul>;
}

export default function PageContents({ sections }) {
  const [activeId, setActiveId] = useState('');
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const contentsId = useId();

  useEffect(() => {
    const ids = sectionIds(sections);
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

  return <aside className="page-contents" onKeyDown={handleKeyDown}>
    <div className="page-contents-inner">
      <button ref={buttonRef} className="contents-toggle" type="button" aria-expanded={open} aria-controls={contentsId} onClick={() => setOpen(!open)}>
        <span>On this page</span>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
          {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 5h14M3 10h14M3 15h14" />}
        </svg>
      </button>
      <nav id={contentsId} className={`contents-nav${open ? ' is-open' : ''}`} aria-label="On this page">
        <p className="contents-heading">On this page</p>
        <ContentsItems sections={sections} activeId={activeId} onSelect={() => setOpen(false)} />
      </nav>
    </div>
  </aside>;
}
