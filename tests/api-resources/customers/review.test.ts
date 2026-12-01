// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource review', () => {
  smokeCase(
    'customers.review.list:required',
    { operation: 'list', path: '/v1/customers/{id}/review' },
    'list: only required params',
    async () => {
      const customerReview = await client.customers.review.list('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'customers.review.list:all',
    { operation: 'list', path: '/v1/customers/{id}/review' },
    'list: required and optional params',
    async () => {
      const customerReview = await client.customers.review.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'customers.review.setVerificationDecision:required',
    { operation: 'setVerificationDecision', path: '/v1/customers/{id}/review' },
    'setVerificationDecision: only required params',
    async () => {
      const customer = await client.customers.review.setVerificationDecision(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          status: 'verified',
        },
      );
    },
  );
  smokeCase(
    'customers.review.setVerificationDecision:all',
    { operation: 'setVerificationDecision', path: '/v1/customers/{id}/review' },
    'setVerificationDecision: required and optional params',
    async () => {
      const customer = await client.customers.review.setVerificationDecision(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
          'Request-Id': 'requestId',
          'Correlation-Id': 'correlationId',
          'Idempotency-Key': 'idempotencyKey',
          status: 'verified',
        },
      );
    },
  );
});
