// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource fundingEvents', () => {
  smokeCase(
    'fundingEvents.list:required',
    { operation: 'list', path: '/v1/funding_events' },
    'list: only required params',
    async () => {
      const fundingEventSummaries = await client.fundingEvents.list({
        page_number: 1,
        page_size: 100,
        sort_by: 'id',
        sort_order: 'asc',
      });
    },
  );
  smokeCase(
    'fundingEvents.list:all',
    { operation: 'list', path: '/v1/funding_events' },
    'list: required and optional params',
    async () => {
      const fundingEventSummaries = await client.fundingEvents.list({
        page_number: 1,
        page_size: 100,
        sort_by: 'id',
        sort_order: 'asc',
        created_from: '2024-01-01',
        created_to: '2024-01-01',
        direction: 'deposit',
        event_type: 'charge_deposit',
        trace_number: 'traceNumber',
        search_text: 'searchText',
        status: ['created'],
        trace_id: 'traceId',
        status_reason: ['insufficient_funds'],
        status_source: ['watchtower'],
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'fundingEvents.retrieve:required',
    { operation: 'retrieve', path: '/v1/funding_events/{id}' },
    'retrieve: only required params',
    async () => {
      const fundingEvent = await client.fundingEvents.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'fundingEvents.retrieve:all',
    { operation: 'retrieve', path: '/v1/funding_events/{id}' },
    'retrieve: required and optional params',
    async () => {
      const fundingEvent = await client.fundingEvents.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'fundingEvents.simulate:required',
    { operation: 'simulate', path: '/v1/funding_events/simulate' },
    'simulate: only required params',
    async () => {
      const fundingEventSimulation = await client.fundingEvents.simulate({
        funding_event_job_type: 'charges',
      });
    },
  );
  smokeCase(
    'fundingEvents.simulate:all',
    { operation: 'simulate', path: '/v1/funding_events/simulate' },
    'simulate: required and optional params',
    async () => {
      const fundingEventSimulation = await client.fundingEvents.simulate({
        'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        funding_event_job_type: 'charges',
        sandbox_outcome: 'standard',
      });
    },
  );
  smokeCase(
    'fundingEvents.listPayments:required',
    { operation: 'listPayments', path: '/v1/funding_event_payments/{id}' },
    'listPayments: only required params',
    async () => {
      const fundingEventPayments = await client.fundingEvents.listPayments(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          default_sort_order: 'asc',
          sort_order: 'asc',
        },
      );
    },
  );
  smokeCase(
    'fundingEvents.listPayments:all',
    { operation: 'listPayments', path: '/v1/funding_event_payments/{id}' },
    'listPayments: required and optional params',
    async () => {
      const fundingEventPayments = await client.fundingEvents.listPayments(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          page_number: 1,
          page_size: 1,
          include_metadata: true,
          default_page_size: 1,
          default_sort: 'created_at',
          default_sort_order: 'asc',
          sort_by: 'created_at',
          sort_order: 'asc',
          'Straddle-Account-Id': '7c9e6679-7425-40de-944b-e07fc1f90ae7',
          'Request-Id': 'requestId',
          'Correlation-Id': 'correlationId',
        },
      );
    },
  );
});
