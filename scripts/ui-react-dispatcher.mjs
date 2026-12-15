// Test-only dispatcher access for the UI component tests.
//
// React 18 exposed the current hook dispatcher as a shared object with a
// `current` field (`__SECRET_INTERNALS...ReactCurrentDispatcher`). React 19
// removed that field; the shared internals object (`__CLIENT_INTERNALS...`)
// itself is the dispatcher React reads on every hook call. `dispatcherRef()`
// returns a stable `{ current }` view over whichever layout the loaded React
// uses, so tests keep one read/write/restore discipline.
import React from 'react';

const internals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
  ?? React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
if (!internals) throw new Error('UI tests require a React build that exposes its client internals');

const legacy = internals.ReactCurrentDispatcher;
export const dispatcherRef = legacy ?? {
  get current() { return internals.H; },
  set current(value) { internals.H = value; },
};
