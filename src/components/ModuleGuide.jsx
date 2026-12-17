import React, { useId } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight, LifeBuoy } from 'lucide-react';

export function GuideBar({ home, name, backTo, helpTo, help }) {
  return (
    <div className="module-guide-bar">
      <div className="container">
        {backTo ? (
          <Link to={backTo}><ArrowLeft size={19} aria-hidden="true" /> {name}</Link>
        ) : (
          <div className="module-breadcrumb">
            <Link to="/">{home}</Link>
            <ChevronRight size={16} aria-hidden="true" />
            <span>{name}</span>
          </div>
        )}
        {helpTo && <Link className="module-guide-help" to={helpTo}><LifeBuoy size={19} aria-hidden="true" /> {help}</Link>}
      </div>
    </div>
  );
}

export function GuideHero({ title, intro, image, imageSize, actionsClass = 'home-hero-actions', children }) {
  return (
    <section className="module-guide-intro">
      <div className="container home-hero-grid">
        <div>
          <h1 className="home-hero-title" data-wsa-heading tabIndex={-1}>{title}</h1>
          <p className="home-hero-subtitle">{intro}</p>
          <div className={actionsClass}>{children}</div>
        </div>
        <img className="home-scene" src={import.meta.env.BASE_URL + image}
          width={imageSize[0]} height={imageSize[1]} alt="" fetchpriority="high" />
      </div>
    </section>
  );
}

export function GuideTask({ to, icon: Icon, title, children }) {
  return (
    <Link className="module-guide-task" to={to}>
      <Icon size={26} aria-hidden="true" />
      <span><strong>{title}</strong>{children && <span>{children}</span>}</span>
      <ArrowRight size={20} aria-hidden="true" />
    </Link>
  );
}

export function GuideDirectory({ id, title, tasks, groups, shelvesOpen = false, children }) {
  const headingId = useId();
  return (
    <div className="container guide-directory" id={id}>
      {children}
      <section className="guide-directory-activities" aria-labelledby={headingId}>
        <h2 id={headingId}>{title}</h2>
        <div className="guide-directory-cards">
          {tasks.map(({ to, icon, label, description }) => (
            <GuideTask key={to} to={to} icon={icon} title={label}>{description}</GuideTask>
          ))}
        </div>
      </section>
      <GuideShelves groups={groups} open={shelvesOpen} />
    </div>
  );
}

function GuideShelves({ groups, open }) {
  return (
    <div className="guide-shelves">
      {groups.map(({ title, icon: Icon, links }) => (
        <details key={title} open={open || undefined}>
          <summary><Icon size={22} aria-hidden="true" /><span>{title}</span></summary>
          <ul>
            {links.map(({ to, label }) => <li key={to}><Link to={to}>{label}</Link></li>)}
          </ul>
        </details>
      ))}
    </div>
  );
}
