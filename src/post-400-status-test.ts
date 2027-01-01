import { sleep, check } from 'k6';
import type { Options } from 'k6/options';
import { randomIntBetween } from 'https://jslib.k6.io/k6-utils/1.6.0/index.js';
import http from 'k6/http';

const BASE_URL = __ENV.BASE_URL || 'https://quickpizza.grafana.com';

export const options: Options = {
  vus: 50,
  duration: '10s',
  // Without a threshold, k6 exits with 0 even when checks fail
  thresholds: {
    checks: ['rate>0.95'],
  },
};

export default () => {
  const res = http.post(`${BASE_URL}/api/status/400`);
  check(res, {
    'status is 400': () => res.status === 400,
  });
  sleep(randomIntBetween(1, 5));
};
