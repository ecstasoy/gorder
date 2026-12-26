// Only the opt-in Live collector writes this file. Builds read the reviewed
// projection without a Stripe account, a webhook secret or a running service.
import { renameSync, rmSync, writeFileSync } from 'node:fs';
import { validateRecording } from './public-data.mjs';

export function saveStripeRecording({ revision, modified, ...run },
  target = new URL('../../public/lab/stripe-run.js', import.meta.url)) {
  const data = { revision, modified, runs: [run] };
  validateRecording(data, 'stripeRecording');
  const temporary = new URL(target.href + '.' + process.pid + '.tmp');
  try {
    writeFileSync(temporary, 'globalThis.stripeRecording = ' + JSON.stringify(data, null, 2) + ';\n');
    renameSync(temporary, target);
  } finally {
    rmSync(temporary, { force: true });
  }
}
