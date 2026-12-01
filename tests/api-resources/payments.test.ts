// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource payments', () => {
  smokeCase(
    'payments.list:required',
    { operation: 'list', path: '/v1/payments' },
    'list: only required params',
    async () => {
      const paymentSummaries = await client.payments.list({
        page_number: 1,
        page_size: 100,
        sort_by: 'id',
        sort_order: 'asc',
        default_sort: 'id',
        default_sort_order: 'asc',
      });
    },
  );
  smokeCase(
    'payments.list:all',
    { operation: 'list', path: '/v1/payments' },
    'list: required and optional params',
    async () => {
      const paymentSummaries = await client.payments.list({
        page_number: 1,
        page_size: 100,
        sort_by: 'id',
        sort_order: 'asc',
        payment_type: ['charge'],
        payment_status: ['created'],
        payment_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        external_id: 'externalId',
        customer_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        paykey_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        paykey: 'paykey',
        min_amount: 1,
        max_amount: 1,
        min_payment_date: '2024-01-01',
        max_payment_date: '2024-01-01',
        min_created_at: '2024-01-01T00:00:00.000Z',
        max_created_at: '2024-01-01T00:00:00.000Z',
        min_effective_at: '2024-01-01T00:00:00.000Z',
        max_effective_at: '2024-01-01T00:00:00.000Z',
        funding_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        search_text: 'searchText',
        default_page_size: 1,
        default_sort: 'id',
        default_sort_order: 'asc',
        status_reason: ['insufficient_funds'],
        status_source: ['watchtower'],
        include_metadata: true,
        is_refund: true,
        has_refund: true,
        is_resubmit: true,
        has_resubmit: true,
        min_updated_at: '2024-01-01T00:00:00.000Z',
        max_updated_at: '2024-01-01T00:00:00.000Z',
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
});
