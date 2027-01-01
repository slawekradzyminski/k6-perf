import { sleep, check } from 'k6';
import type { Options } from 'k6/options';
import http, { type StructuredRequestBody } from 'k6/http';

// The path is relative to this file
const binFile = open('../assets/test.png', 'b');
const BASE_URL = __ENV.BASE_URL || 'https://quickpizza.grafana.com';

export const options: Options = {
  vus: 5,
  duration: '10s',
  // Without a threshold, k6 exits with 0 even when checks fail
  thresholds: {
    checks: ['rate>0.95'],
  },
};

export default (): void => {
  const postData: StructuredRequestBody = { file: http.file(binFile, 'test.png') };
  const response = http.post(`${BASE_URL}/api/post`, postData);

  check(response, {
    'status is 200': r => r.status === 200,
  });

  sleep(1);
};
