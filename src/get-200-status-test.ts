import { sleep, check } from 'k6';
import type { Options } from 'k6/options';
import http from 'k6/http';

const BASE_URL = __ENV.BASE_URL || 'https://quickpizza.grafana.com';

export const options: Options = {
  vus: 5,
  duration: '5s',
  // Without a threshold, k6 exits with 0 even when checks fail
  thresholds: {
    checks: ['rate>0.95'],
  },
};

export default () => {
  const res = http.get(BASE_URL);
  check(res, {
    'status is 200': () => res.status === 200,
  });
  sleep(1);
};
