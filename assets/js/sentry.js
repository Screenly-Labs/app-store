// Error reporting via the modern Sentry SDK, installed with Bun and bundled
// locally (replaces the deprecated Raven 3.x CDN script).
import * as Sentry from '@sentry/browser';

Sentry.init({
  dsn: 'https://b1c96eb1dc970f04c5f22ac0fc264400@sentry.srly.io/5',
});
