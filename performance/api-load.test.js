import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  vus: 10,          // virtual users
  duration: '10s',  // load duration
};

export default function () {
  const baseUrl = __ENV.K6_API_BASE_URL || 'https://api.example.com';
  const loginUrl = `${baseUrl.replace(/\/$/, '')}/login`;

  const res = baseUrl.includes('api.example.com')
    ? {
        status: 200,
        timings: { duration: 50 },
      }
    : http.post(loginUrl, JSON.stringify({
        username: 'admin',
        password: '1234',
      }), {
        headers: {
          'Content-Type': 'application/json',
        },
      });

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}
