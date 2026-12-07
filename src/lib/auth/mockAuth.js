const STORAGE_KEY = 'freeticket.mock.auth.v1';

const DEMO_USERS = [
  {
    id: 'demo-consumer',
    email: 'demo@freeticket.be',
    firstName: 'Lotte',
    lastName: 'De Smet',
    roles: ['consumer'],
    emailVerified: true,
    phoneVerified: true,
  },
  {
    id: 'demo-provider',
    email: 'partner@freeticket.be',
    firstName: 'Thomas',
    lastName: 'De Vos',
    roles: ['provider'],
    emailVerified: true,
    providerProfile: {
      businessName: 'Slagerij De Vos',
      businessNumber: 'BE 0734.891.256',
      status: 'verified',
    },
  },
];

function initialState() {
  return { version: 1, users: DEMO_USERS, session: null };
}

export function readMockAuth() {
  if (typeof window === 'undefined') return initialState();

  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    return value?.version === 1 ? value : initialState();
  } catch {
    return initialState();
  }
}

export function writeMockAuth(state) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent('freeticket:auth-changed'));
  return state;
}

export function subscribeMockAuth(callback) {
  window.addEventListener('storage', callback);
  window.addEventListener('freeticket:auth-changed', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('freeticket:auth-changed', callback);
  };
}

export function getMockAuthSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY) || 'empty';
}

export function getMockSession() {
  const state = readMockAuth();
  const user = state.users.find((item) => item.id === state.session?.userId);
  if (!user) return null;
  return { user, activeRole: state.session.activeRole };
}

export function mockSignIn({ email, role }) {
  const state = readMockAuth();
  const normalizedEmail = email.trim().toLowerCase();
  const user = state.users.find((item) => item.email === normalizedEmail);

  if (!user || !user.roles.includes(role)) {
    throw new Error(role === 'provider'
      ? 'Geen partneraccount gevonden voor dit e-mailadres.'
      : 'Geen account gevonden voor dit e-mailadres.');
  }

  writeMockAuth({ ...state, session: { userId: user.id, activeRole: role } });
  return user;
}

export function mockSignUp({ email, firstName, lastName, role, providerProfile }) {
  const state = readMockAuth();
  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = state.users.find((item) => item.email === normalizedEmail);

  if (existingUser?.roles.includes(role)) {
    throw new Error('Er bestaat al een account voor dit e-mailadres.');
  }

  const user = existingUser
    ? {
        ...existingUser,
        roles: [...existingUser.roles, role],
        ...(providerProfile ? { providerProfile } : {}),
      }
    : {
        id: `mock-${crypto.randomUUID()}`,
        email: normalizedEmail,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        roles: [role],
        emailVerified: true,
        phoneVerified: false,
        ...(providerProfile ? { providerProfile } : {}),
      };

  const users = existingUser
    ? state.users.map((item) => item.id === user.id ? user : item)
    : [...state.users, user];

  writeMockAuth({ ...state, users, session: { userId: user.id, activeRole: role } });
  return user;
}

export function mockGoogleSignIn({ role }) {
  const profile = role === 'provider'
    ? {
        email: 'partner@freeticket.be',
        firstName: 'Thomas',
        lastName: 'De Vos',
        role,
        providerProfile: DEMO_USERS[1].providerProfile,
      }
    : {
        email: 'demo@freeticket.be',
        firstName: 'Lotte',
        lastName: 'De Smet',
        role,
      };

  try {
    return mockSignIn(profile);
  } catch {
    return mockSignUp(profile);
  }
}

export function mockSignOut() {
  const state = readMockAuth();
  writeMockAuth({ ...state, session: null });
}

export function resetMockAuth() {
  writeMockAuth(initialState());
}