import { useState, useEffect } from 'react';

export interface OnboardingData {
  university: string;
  year: string;
  program: string;
  department: string;
  firstGen: 'yes' | 'no' | 'prefer_not' | null;
  completed: boolean;
  hasSeenSplash: boolean;
}

const defaultData: OnboardingData = {
  university: '',
  year: '',
  program: '',
  department: '',
  firstGen: null,
  completed: false,
  hasSeenSplash: false,
};

const STORAGE_KEY = 'rahbar.onboarding';

let isReady = false;
let store: OnboardingData = { ...defaultData };
const listeners: Array<() => void> = [];

function canUseLocalStorage() {
  return typeof globalThis !== 'undefined' && 'localStorage' in globalThis;
}

function notify() {
  listeners.forEach(fn => fn());
}

function loadPersistedData() {
  if (!canUseLocalStorage()) {
    isReady = true;
    return;
  }

  try {
    const saved = globalThis.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<OnboardingData>;
      store = {
        ...store,
        ...parsed,
        hasSeenSplash: false,
      };
    }
  } catch {
    store = { ...defaultData };
  } finally {
    isReady = true;
  }
}

function persistData() {
  if (!canUseLocalStorage()) return;

  const { hasSeenSplash, ...persisted } = store;
  globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
}

loadPersistedData();

export function getOnboardingData() {
  return store;
}

export function setOnboardingData(updates: Partial<OnboardingData>) {
  store = { ...store, ...updates };
  persistData();
  notify();
}

export function markSplashSeen() {
  store = { ...store, hasSeenSplash: true };
  notify();
}

export function useOnboardingData() {
  const [data, setData] = useState<OnboardingData>({ ...store });
  const [ready, setReady] = useState(isReady);

  useEffect(() => {
    const update = () => {
      setData({ ...store });
      setReady(isReady);
    };
    listeners.push(update);
    update();
    return () => {
      const idx = listeners.indexOf(update);
      if (idx >= 0) listeners.splice(idx, 1);
    };
  }, []);

  return { data, ready, setData: setOnboardingData };
}
