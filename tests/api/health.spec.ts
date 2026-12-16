import { test, expect } from '@playwright/test';

test('GET /ping responds 201 (known quirk: should be 200)', async ({ request }) => {
  const response = await request.get('/ping');
  expect(response.status()).toBe(201);
});
