// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource payouts', () => {
  smokeCase(
    'payouts.retrieve:required',
    { operation: 'retrieve', path: '/v1/payouts/{id}' },
    'retrieve: only required params',
    async () => {
      const payout = await client.payouts.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'payouts.retrieve:all',
    { operation: 'retrieve', path: '/v1/payouts/{id}' },
    'retrieve: required and optional params',
    async () => {
      const payout = await client.payouts.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'payouts.update:required',
    { operation: 'update', path: '/v1/payouts/{id}' },
    'update: only required params',
    async () => {
      const payout = await client.payouts.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        description: '',
        amount: 10000,
        payment_date: '2024-01-01',
      });
    },
  );
  smokeCase(
    'payouts.update:all',
    { operation: 'update', path: '/v1/payouts/{id}' },
    'update: required and optional params',
    async () => {
      const payout = await client.payouts.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        description: '',
        amount: 10000,
        payment_date: '2024-01-01',
        metadata: {},
      });
    },
  );
  smokeCase(
    'payouts.create:required',
    { operation: 'create', path: '/v1/payouts' },
    'create: only required params',
    async () => {
      const payout = await client.payouts.create({
        paykey: '',
        description: 'Vendor invoice payment',
        amount: 10000,
        currency: 'USD',
        payment_date: '2024-01-01',
        device: {
          ip_address: '192.168.1.1',
        },
        external_id: '',
      });
    },
  );
  smokeCase(
    'payouts.create:all',
    { operation: 'create', path: '/v1/payouts' },
    'create: required and optional params',
    async () => {
      const payout = await client.payouts.create({
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        paykey: '',
        description: 'Vendor invoice payment',
        amount: 10000,
        currency: 'USD',
        payment_date: '2024-01-01',
        device: {
          ip_address: '192.168.1.1',
        },
        external_id: '',
        config: {
          sandbox_outcome: 'standard',
          auto_hold: false,
          auto_hold_message: '',
        },
        metadata: {},
      });
    },
  );
  smokeCase(
    'payouts.hold:required',
    { operation: 'hold', path: '/v1/payouts/{id}/hold' },
    'hold: only required params',
    async () => {
      const payout = await client.payouts.hold('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'payouts.hold:all',
    { operation: 'hold', path: '/v1/payouts/{id}/hold' },
    'hold: required and optional params',
    async () => {
      const payout = await client.payouts.hold('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        reason: '',
      });
    },
  );
  smokeCase(
    'payouts.release:required',
    { operation: 'release', path: '/v1/payouts/{id}/release' },
    'release: only required params',
    async () => {
      const payout = await client.payouts.release('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'payouts.release:all',
    { operation: 'release', path: '/v1/payouts/{id}/release' },
    'release: required and optional params',
    async () => {
      const payout = await client.payouts.release('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        reason: '',
      });
    },
  );
  smokeCase(
    'payouts.cancel:required',
    { operation: 'cancel', path: '/v1/payouts/{id}/cancel' },
    'cancel: only required params',
    async () => {
      const payout = await client.payouts.cancel('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'payouts.cancel:all',
    { operation: 'cancel', path: '/v1/payouts/{id}/cancel' },
    'cancel: required and optional params',
    async () => {
      const payout = await client.payouts.cancel('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        reason: '',
      });
    },
  );
  smokeCase(
    'payouts.listUnmasked:required',
    { operation: 'listUnmasked', path: '/v1/payouts/{id}/unmask' },
    'listUnmasked: only required params',
    async () => {
      const unmaskedPayout = await client.payouts.listUnmasked('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'payouts.listUnmasked:all',
    { operation: 'listUnmasked', path: '/v1/payouts/{id}/unmask' },
    'listUnmasked: required and optional params',
    async () => {
      const unmaskedPayout = await client.payouts.listUnmasked('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'payouts.resubmit:required',
    { operation: 'resubmit', path: '/v1/payouts/{id}/resubmit' },
    'resubmit: only required params',
    async () => {
      const payout = await client.payouts.resubmit('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'payouts.resubmit:all',
    { operation: 'resubmit', path: '/v1/payouts/{id}/resubmit' },
    'resubmit: required and optional params',
    async () => {
      const payout = await client.payouts.resubmit('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        description: '',
        payment_date: '2024-01-01',
        external_id: '',
      });
    },
  );
  smokeCase(
    'payouts.uploadAuthorizationProof:required',
    { operation: 'uploadAuthorizationProof', path: '/v1/payouts/{id}/authorization' },
    'uploadAuthorizationProof: only required params',
    async () => {
      const payout = await client.payouts.uploadAuthorizationProof('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        File: new File(['file'], 'file'),
      });
    },
  );
  smokeCase(
    'payouts.uploadAuthorizationProof:all',
    { operation: 'uploadAuthorizationProof', path: '/v1/payouts/{id}/authorization' },
    'uploadAuthorizationProof: required and optional params',
    async () => {
      const payout = await client.payouts.uploadAuthorizationProof('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        File: new File(['file'], 'file'),
      });
    },
  );
});
