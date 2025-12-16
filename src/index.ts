/**
 * FeedFlow SDK for JavaScript/TypeScript
 *
 * @example
 * ```typescript
 * import { FeedFlowClient } from '@feedflow/sdk';
 *
 * const client = new FeedFlowClient({
 *   apiKey: 'your-api-key'
 * });
 *
 * // Get events
 * const events = await client.events.list({
 *   importance: 'high',
 *   limit: 10
 * });
 *
 * // Verify a claim
 * const verification = await client.verify('OpenAI releases GPT-5');
 * ```
 */

export { FeedFlowClient } from './client';
export type { FeedFlowConfig, FeedFlowOptions } from './types';
export * from './resources';
export * from './models';
export * from './errors';