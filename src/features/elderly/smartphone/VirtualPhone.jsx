import React, { useId, useLayoutEffect, useRef } from 'react';
import { ArrowLeft, ChevronDown, ChevronRight, Home, Monitor, Settings, Signal, Sun, Wifi } from 'lucide-react';
import { NETWORKS } from './engine';
import './smartphone.css';

export default function VirtualPhone({ phone, onAction, highlight, disabled = false, copy: c, customScreen = null }) {
  const phoneRef = useRef(null);
  const headerRef = useRef(null);
  const restoreControl = useRef(null);
  const brightnessId = useId();
  const headingId = useId();
  const screen = customScreen ? customScreen.screenId : (phone.quickOpen ? 'quick' : phone.screen);
  const previousScreen = useRef(screen);

  useLayoutEffect(() => {
    if (previousScreen.current !== screen && restoreControl.current) {
      const original = phoneRef.current.querySelector(`[data-control="${restoreControl.current}"]`);
      (original || headerRef.current)?.focus({ preventScroll: true });
    }
    restoreControl.current = null;
    previousScreen.current = screen;
  }, [screen]);

  function activate(id, value) {
    // Only restore focus after navigation initiated inside the phone.
    if (!customScreen && ['home', 'back', 'settings', 'display', 'quick', 'networks'].includes(id)) {
      restoreControl.current = phone.quickOpen ? 'quick' : phone.screen;
      if (['settings', 'display', 'networks'].includes(id) || (id === 'quick' && !phone.quickOpen)) {
        restoreControl.current = 'screen-title';
      }
    }
    onAction(id, value);
  }

  function control(id, label, Icon, pressed, className = '') {
    return (
      <button type="button" key={id} disabled={disabled} data-control={id} aria-pressed={pressed}
        className={`ds-phone-control ${className} ${highlight === id ? 'ds-phone-target' : ''}`}
        onClick={() => activate(id)}>
        {Icon && <Icon aria-hidden="true" size={22} />}
        <span>{label}</span>
      </button>
    );
  }

  const stateLabel = (value) => value ? c.on : c.off;
  const wifiToggle = () => control('wifi', `${c.wifi} · ${stateLabel(phone.wifi)}`, Wifi, phone.wifi);
  const preview = (
    <p className={`ds-phone-sample ${phone.textSize === 'large' ? 'ds-phone-large' : ''}`}
      style={{ backgroundColor: `hsl(43 85% ${76 + phone.brightness * 0.22}%)` }}>
      {c.preview}
    </p>
  );
  const brightness = (
    <div className="ds-phone-adjust">
      <label htmlFor={brightnessId}><Sun size={20} aria-hidden="true" /> {c.brightness} · {phone.brightness}%</label>
      <input id={brightnessId} disabled={disabled} type="range" min="0" max="100" step="5" data-control="brightness"
        className={highlight === 'brightness' ? 'ds-phone-target' : undefined}
        value={phone.brightness} aria-valuetext={`${phone.brightness}%`}
        onChange={(event) => activate('brightness', Number(event.target.value))} />
    </div>
  );
  if (customScreen) {
    return (
      <section className="ds-phone-device" ref={phoneRef} aria-label={customScreen.simulationLabel}>
        <div className="ds-phone-glass">
          <div className="ds-phone-bar">
            <strong>{customScreen.simulationLabel}</strong>
            {customScreen.statusBadge && <span>{customScreen.statusBadge}</span>}
          </div>
          <div className="ds-phone-body">
            <h3 tabIndex={-1} ref={headerRef} id={headingId}>{customScreen.title}</h3>
            {customScreen.content}
          </div>
          <div className="ds-phone-navigation">
            {control('back', customScreen.backLabel || 'Back', ArrowLeft)}
            {control('home', customScreen.homeLabel || 'Home', Home)}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="ds-phone-device" ref={phoneRef} aria-label={c.nav}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && phone.quickOpen && !disabled) {
          event.preventDefault();
          activate('quick');
        }
      }}>
      <div className="ds-phone-glass">
        <div className="ds-phone-bar">
          <strong>{c.nav}</strong>
          <span><Wifi size={16} aria-hidden="true" />{c.wifi} · {stateLabel(phone.wifi)}</span>
          <span><Signal size={16} aria-hidden="true" />{c.data} · {stateLabel(phone.data)}</span>
        </div>
        {phone.wifi && <p className="ds-phone-connection">{phone.network ? `${c.connected} · ${c[phone.network]}` : c.disconnected}</p>}
        <div className="ds-phone-body">
          {control('quick', phone.quickOpen ? c.closeQuick : c.quick, ChevronDown, phone.quickOpen, 'ds-phone-pull')}
          <h3 tabIndex={-1} ref={headerRef} id={headingId}>{c[screen]}</h3>
          {screen === 'home' && control('settings', c.settings, Settings, undefined, 'ds-phone-app')}
          {screen === 'settings' && <>
            {control('networks', c.networks, Wifi)}
            {control('display', c.display, Monitor)}
          </>}
          {screen === 'quick' && <>
            {wifiToggle()}
            {control('networks', c.networks, ChevronRight)}
            {control('data', `${c.data} · ${stateLabel(phone.data)}`, Signal, phone.data)}
            {brightness}
            {preview}
          </>}
          {screen === 'networks' && <>
            {wifiToggle()}
            {phone.wifi ? NETWORKS.map((id) => control(id,
              phone.network === id ? `${c[id]} · ${c.connected}` : c[id], Wifi, phone.network === id))
              : <p>{c.enableFirst}</p>}
          </>}
          {screen === 'display' && <>
            {brightness}
            <fieldset className="ds-phone-sizes">
              <legend>{c.textSize}</legend>
              {['normal', 'large'].map((id) => control(id, c[id], null, phone.textSize === id))}
            </fieldset>
            {preview}
          </>}
        </div>
        <div className="ds-phone-navigation">
          {control('back', c.back, ArrowLeft)}
          {control('home', c.home, Home)}
        </div>
      </div>
    </section>
  );
}
