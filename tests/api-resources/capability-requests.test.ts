// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource capabilityRequests', () => {
  smokeCase(
    'capabilityRequests.create:required',
    { operation: 'create', path: '/v1/accounts/{account_id}/capability_requests' },
    'create: only required params',
    async () => {
      const capabilityRequests = await client.capabilityRequests.create(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {},
      );
    },
  );
  smokeCase(
    'capabilityRequests.create:all',
    { operation: 'create', path: '/v1/accounts/{account_id}/capability_requests' },
    'create: required and optional params',
    async () => {
      const capabilityRequests = await client.capabilityRequests.create(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          'Request-Id': 'requestId',
          'Correlation-Id': 'correlationId',
          'Idempotency-Key': 'idempotencyKey',
          charges: {
            enable: false,
            max_amount: 0,
            daily_amount: 0,
            monthly_count: 0,
            monthly_amount: 0,
          },
          payouts: {
            enable: false,
            max_amount: 0,
            daily_amount: 0,
            monthly_count: 0,
            monthly_amount: 0,
          },
          internet: {
            enable: false,
          },
          individuals: {
            enable: false,
          },
          businesses: {
            enable: false,
          },
          signed_agreement: {
            enable: false,
          },
        },
      );
    },
  );
  smokeCase(
    'capabilityRequests.list:required',
    { operation: 'list', path: '/v1/accounts/{account_id}/capability_requests' },
    'list: only required params',
    async () => {
      const capabilityRequests = await client.capabilityRequests.list(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          page_number: 1,
          page_size: 100,
          sort_by: 'id',
          sort_order: 'asc',
        },
      );
    },
  );
  smokeCase(
    'capabilityRequests.list:all',
    { operation: 'list', path: '/v1/accounts/{account_id}/capability_requests' },
    'list: required and optional params',
    async () => {
      const capabilityRequests = await client.capabilityRequests.list(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          type: 'charges',
          category: 'payment_type',
          status: 'active',
          page_number: 1,
          page_size: 100,
          sort_by: 'id',
          sort_order: 'asc',
          'Request-Id': 'requestId',
          'Correlation-Id': 'correlationId',
        },
      );
    },
  );
});
