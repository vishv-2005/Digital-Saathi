import React, { useRef, useState } from 'react';
import { useLanguage } from '../../../hooks/useLanguage';
import SpeechButton from '../../../components/SpeechButton';
import { TASKS, createSession, interact, nextControl, stepInfo } from './engine';
import { browserStorage, loadProgress, resetProgress, saveCompletion } from './progress';
import { getPhoneCopy } from './copy';
import VirtualPhone from './VirtualPhone';

const categoryTasks = [TASKS.slice(0, 1), TASKS.slice(1, 4), TASKS.slice(4)];

export default function SmartphoneLearningSection() {
  const { language } = useLanguage();
  const c = getPhoneCopy(language);
  const [record, setRecord] = useState(() => loadProgress(browserStorage()));
  const [mode, setMode] = useState('guided');
  const [session, setSession] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [resetFailed, setResetFailed] = useState(false);
  const section = useRef(null);
  const completed = new Set([...record.progress.guided, ...record.progress.assisted, ...record.progress.independent]);
  const taskId = session?.taskId;
  const task = c.tasks[taskId];
  const control = session && nextControl(session);
  const instruction = c.instructions[control];
  const step = session && stepInfo(session);
  const taskIndex = TASKS.indexOf(taskId);

  function focusAfterRender(selector) {
    requestAnimationFrame(() => section.current?.querySelector(selector)?.focus());
  }

  function start(id) {
    setSession(createSession(id, mode));
    setUsedHint(false);
    setShowHint(false);
    focusAfterRender('[data-task-title]');
  }

  function exit() {
    setSession(null);
    focusAfterRender('[data-task="' + taskId + '"]');
  }

  function handleControl(id, value) {
    const next = interact(session, id, value);
    setSession(next);
    setShowHint(false);
    if (next.complete && !session.complete) {
      const category = mode === 'independent' && usedHint ? 'assisted' : mode;
      const saved = saveCompletion(browserStorage(), record.progress, category, taskId, resetFailed);
      setRecord(saved);
      setResetFailed(resetFailed && !saved.available);
      focusAfterRender('[data-complete]');
    }
  }

  function reset() {
    if (!window.confirm(c.confirmReset)) return;
    const result = resetProgress(browserStorage());
    setRecord(result);
    setResetFailed(!result.available);
  }

  const feedback = session?.feedback === 'retry' ? c.recovery
    : session?.feedback === 'progress' && mode === 'guided' ? c.correct : '';
  const narration = task && [task.objective, session.complete ? task.success : '',
    session.complete ? task.reminder : feedback,
    !session.complete && (mode === 'guided' || showHint) ? instruction : '',
    showHint && mode === 'guided' ? c.hints[control] : ''].filter(Boolean).join(' ');

  return (
    <section id="elderly-smartphone" className="elderly-section ds-phone-module" ref={section} aria-labelledby="practice-phone-title">
      <div className="container">
        <h2 id="practice-phone-title" className="section-title">{c.title}</h2>
        <p>{c.intro}</p>
        <p className="ds-phone-status">{c.notice}</p>
        <p>{c.progress} · {completed.size} / {TASKS.length}</p>
        {!record.available && <p role="status">{resetFailed ? c.resetFailed : c.storageWarning}</p>}
        {!session ? <>
          <h3>{c.selectTask}</h3>
          <div className="ds-phone-actions" role="group" aria-label={c.selectTask}>
            {['guided', 'independent'].map(item => (
              <button type="button" key={item} data-mode={item} aria-pressed={mode === item}
                onClick={() => setMode(item)}>{c[item]}</button>
            ))}
          </div>
          {categoryTasks.map((ids, i) => <div key={ids[0]}>
            <h4>{c.categories[i]}</h4>
            <div className="ds-phone-tasks">
              {ids.map(id => <article key={id}>
                <h5>{c.tasks[id].title}</h5>
                <p>{c.tasks[id].objective}</p>
                <p>{completed.has(id) ? [
                  record.progress.guided.includes(id) && c.guidedDone,
                  record.progress.independent.includes(id) && c.independentDone,
                  record.progress.assisted.includes(id) && c.assistedDone,
                ].filter(Boolean).join(' · ') : c.incomplete}</p>
                <button type="button" data-task={id} onClick={() => start(id)}
                  aria-label={(completed.has(id) ? c.retry : c.start) + ' · ' + c.tasks[id].title}>
                  {completed.has(id) ? c.retry : c.start}
                </button>
              </article>)}
            </div>
          </div>)}
          <button type="button" data-action="reset" onClick={reset}>{c.reset}</button>
        </> : <div className="ds-phone-grid">
          <div className="ds-phone-coach">
            <p>{c[mode]}</p>
            <h3 data-task-title tabIndex="-1">{task.title}</h3>
            <p>{task.objective}</p>
            <div aria-live="polite" aria-atomic="true">
              {session.complete ? <div data-complete tabIndex="-1">
                <strong>{task.success}</strong>
                <p>{task.reminder}</p>
              </div> : <>
                {feedback && <p>{feedback}</p>}
                {mode === 'guided' && <p>{c.step} {step.current} / {step.total}</p>}
                {(mode === 'guided' || showHint) && <strong>{instruction}</strong>}
                {showHint && mode === 'guided' && <p>{c.hints[control]}</p>}
              </>}
            </div>
            <SpeechButton text={narration} />
            <div className="ds-phone-actions">
              {!session.complete && <button type="button" data-action="hint" aria-expanded={showHint}
                onClick={() => { setShowHint(!showHint); setUsedHint(true); }}>{c.hint}</button>}
              {session.complete && taskIndex < TASKS.length - 1 && <button type="button" data-action="next"
                onClick={() => start(TASKS[taskIndex + 1])}>{c.next}</button>}
              <button type="button" data-action="restart" onClick={() => start(taskId)}>{c.restart}</button>
              <button type="button" data-action="exit" onClick={exit}>{c.taskList}</button>
            </div>
          </div>
          <VirtualPhone phone={session.phone} copy={c} onAction={handleControl}
            disabled={session.complete} highlight={mode === 'guided' ? control : null} />
        </div>}
      </div>
    </section>
  );
}
