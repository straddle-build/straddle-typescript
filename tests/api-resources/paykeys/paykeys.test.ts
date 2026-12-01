// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource paykeys', () => {
  smokeCase(
    'paykeys.retrieve:required',
    { operation: 'retrieve', path: '/v1/paykeys/{id}' },
    'retrieve: only required params',
    async () => {
      const paykey = await client.paykeys.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'paykeys.retrieve:all',
    { operation: 'retrieve', path: '/v1/paykeys/{id}' },
    'retrieve: required and optional params',
    async () => {
      const paykey = await client.paykeys.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'paykeys.listUnmasked:required',
    { operation: 'listUnmasked', path: '/v1/paykeys/{id}/unmasked' },
    'listUnmasked: only required params',
    async () => {
      const unmaskedPaykey = await client.paykeys.listUnmasked('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'paykeys.listUnmasked:all',
    { operation: 'listUnmasked', path: '/v1/paykeys/{id}/unmasked' },
    'listUnmasked: required and optional params',
    async () => {
      const unmaskedPaykey = await client.paykeys.listUnmasked('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'paykeys.list:required',
    { operation: 'list', path: '/v1/paykeys' },
    'list: only required params',
    async () => {
      const paykeySummaries = await client.paykeys.list({
        page_number: 1,
        page_size: 100,
        sort_order: 'asc',
      });
    },
  );
  smokeCase(
    'paykeys.list:all',
    { operation: 'list', path: '/v1/paykeys' },
    'list: required and optional params',
    async () => {
      const paykeySummaries = await client.paykeys.list({
        customer_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        page_number: 1,
        page_size: 100,
        status: ['pending'],
        sort_by: 'institution_name',
        sort_order: 'asc',
        source: ['bank_account'],
        unblock_eligible: true,
        search_text: 'searchText',
        created_from: '2024-01-01T00:00:00.000Z',
        created_to: '2024-01-01T00:00:00.000Z',
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'paykeys.reveal:required',
    { operation: 'reveal', path: '/v1/paykeys/{id}/reveal' },
    'reveal: only required params',
    async () => {
      const revealedPaykey = await client.paykeys.reveal('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'paykeys.reveal:all',
    { operation: 'reveal', path: '/v1/paykeys/{id}/reveal' },
    'reveal: required and optional params',
    async () => {
      const revealedPaykey = await client.paykeys.reveal('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'paykeys.cancel:required',
    { operation: 'cancel', path: '/v1/paykeys/{id}/cancel' },
    'cancel: only required params',
    async () => {
      const paykey = await client.paykeys.cancel('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'paykeys.cancel:all',
    { operation: 'cancel', path: '/v1/paykeys/{id}/cancel' },
    'cancel: required and optional params',
    async () => {
      const paykey = await client.paykeys.cancel('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        reason: '',
      });
    },
  );
  smokeCase(
    'paykeys.refreshReview:required',
    { operation: 'refreshReview', path: '/v1/paykeys/{id}/refresh_review' },
    'refreshReview: only required params',
    async () => {
      const paykey = await client.paykeys.refreshReview('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'paykeys.refreshReview:all',
    { operation: 'refreshReview', path: '/v1/paykeys/{id}/refresh_review' },
    'refreshReview: required and optional params',
    async () => {
      const paykey = await client.paykeys.refreshReview('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
      });
    },
  );
  smokeCase(
    'paykeys.refreshBalance:required',
    { operation: 'refreshBalance', path: '/v1/paykeys/{id}/refresh_balance' },
    'refreshBalance: only required params',
    async () => {
      const paykey = await client.paykeys.refreshBalance('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'paykeys.refreshBalance:all',
    { operation: 'refreshBalance', path: '/v1/paykeys/{id}/refresh_balance' },
    'refreshBalance: required and optional params',
    async () => {
      const paykey = await client.paykeys.refreshBalance('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
      });
    },
  );
  smokeCase(
    'paykeys.unblock:required',
    { operation: 'unblock', path: '/v1/paykeys/{id}/unblock' },
    'unblock: only required params',
    async () => {
      const paykey = await client.paykeys.unblock('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'paykeys.unblock:all',
    { operation: 'unblock', path: '/v1/paykeys/{id}/unblock' },
    'unblock: required and optional params',
    async () => {
      const paykey = await client.paykeys.unblock('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        message: '',
      });
    },
  );
});
