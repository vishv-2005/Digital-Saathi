export const NETWORKS = ['home-network', 'community-network'];
export const CONTROLS = [
  'settings', 'home', 'back', 'quick', 'wifi', 'networks', ...NETWORKS,
  'data', 'brightness', 'display', 'normal', 'large',
];

const quick = (phone) => phone.quickOpen;
const settings = (phone) => !phone.quickOpen && phone.screen === 'settings';
const networks = (phone) => !phone.quickOpen && phone.screen === 'networks';
const display = (phone) => !phone.quickOpen && phone.screen === 'display';
const guide = (current, control) => ({ current, control });

// Each route describes the next useful action from the current phone state.
// Alternate routes can satisfy the same objective in either practice mode.
const objectives = {
  'phone-navigation': {
    steps: 2,
    achieved: (phone, session) => session.visitedSettings && phone.screen === 'home' && !phone.quickOpen,
    guide: (phone, session) => {
      if (session.visitedSettings) return guide(2, 'home');
      if (phone.quickOpen) return guide(1, 'quick');
      return guide(1, phone.screen === 'home' ? 'settings' : 'home');
    },
  },
  'enable-wifi': {
    steps: 2,
    achieved: (phone) => phone.wifi,
    guide: (phone) => quick(phone) || networks(phone) ? guide(2, 'wifi') : guide(1, 'quick'),
  },
  'connect-network': {
    steps: 4,
    achieved: (phone) => phone.wifi && phone.network === 'community-network',
    guide: (phone) => {
      if (networks(phone)) return phone.wifi ? guide(4, 'community-network') : guide(3, 'wifi');
      if (quick(phone) || settings(phone)) return guide(2, 'networks');
      return guide(1, 'quick');
    },
  },
  'enable-mobile-data': {
    steps: 2,
    achieved: (phone) => phone.data,
    guide: (phone) => quick(phone) ? guide(2, 'data') : guide(1, 'quick'),
  },
  'adjust-brightness': {
    steps: 2,
    achieved: (phone) => phone.brightness >= 60 && phone.brightness <= 80,
    guide: (phone) => quick(phone) || display(phone) ? guide(2, 'brightness') : guide(1, 'quick'),
  },
  'enlarge-text': {
    steps: 3,
    achieved: (phone) => phone.textSize === 'large',
    guide: (phone) => {
      if (phone.quickOpen) return guide(1, 'quick');
      if (display(phone)) return guide(3, 'large');
      if (settings(phone)) return guide(2, 'display');
      return guide(1, phone.screen === 'home' ? 'settings' : 'home');
    },
  },
};

export const TASKS = Object.keys(objectives);

export function createSession(taskId, mode = 'guided') {
  if (!TASKS.includes(taskId) || !['guided', 'independent'].includes(mode)) return null;
  return {
    taskId, mode, complete: false, visitedSettings: false, feedback: 'ready',
    phone: {
      screen: 'home', history: [], quickOpen: false, wifi: false, data: false,
      network: null, brightness: 30, textSize: 'normal',
    },
  };
}

export function nextControl(session) {
  if (!session || session.complete) return null;
  return objectives[session.taskId].guide(session.phone, session).control;
}

export function stepInfo(session) {
  const objective = objectives[session.taskId];
  const current = session.complete ? objective.steps : objective.guide(session.phone, session).current;
  return { current, total: objective.steps };
}

function openScreen(phone, screen) {
  const history = screen === phone.screen ? phone.history : [...phone.history, phone.screen];
  return { ...phone, screen, history, quickOpen: false };
}

function changePhone(phone, control, value) {
  switch (control) {
    case 'quick':
      return { ...phone, quickOpen: !phone.quickOpen };
    case 'home':
      return { ...phone, screen: 'home', history: [], quickOpen: false };
    case 'back':
      if (phone.quickOpen) return { ...phone, quickOpen: false };
      if (!phone.history.length) return phone;
      return { ...phone, screen: phone.history.at(-1), history: phone.history.slice(0, -1) };
    case 'settings':
      return !phone.quickOpen && phone.screen === 'home' ? openScreen(phone, 'settings') : phone;
    case 'networks':
      return quick(phone) || settings(phone) ? openScreen(phone, 'networks') : phone;
    case 'display':
      return settings(phone) ? openScreen(phone, 'display') : phone;
    case 'wifi':
      if (!quick(phone) && !networks(phone)) return phone;
      return { ...phone, wifi: !phone.wifi, network: null };
    case 'home-network':
    case 'community-network':
      return networks(phone) && phone.wifi ? { ...phone, network: control } : phone;
    case 'data':
      return quick(phone) ? { ...phone, data: !phone.data } : phone;
    case 'brightness':
      if ((!quick(phone) && !display(phone)) || !Number.isFinite(value)) return phone;
      return { ...phone, brightness: Math.max(0, Math.min(100, Math.round(value))) };
    case 'normal':
    case 'large':
      return display(phone) ? { ...phone, textSize: control } : phone;
    default:
      return phone;
  }
}

export function interact(session, control, value) {
  if (!session || session.complete) return session;
  const phone = changePhone(session.phone, control, value);
  const updated = {
    ...session,
    phone,
    visitedSettings: session.visitedSettings || phone.screen === 'settings',
  };
  const objective = objectives[session.taskId];
  const complete = phone !== session.phone && objective.achieved(phone, updated);
  const advanced = objective.guide(phone, updated).current > stepInfo(session).current;
  let feedback = 'retry';
  if (complete) feedback = 'complete';
  else if (advanced || (control === nextControl(session) && phone !== session.phone && control !== 'brightness')) {
    feedback = 'progress';
  }
  return { ...updated, complete, feedback };
}
