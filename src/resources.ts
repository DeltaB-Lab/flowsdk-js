import type { FeedFlowClient } from './client';
import type { ListParams, PaginationParams } from './types';
import {
  Stream,
  Event,
  EventCluster,
  Webhook,
  WebhookEvent,
} from './models';

abstract class BaseResource {
  constructor(protected client: FeedFlowClient) {}
}

export class StreamsResource extends BaseResource {
  /**
   * List feed streams
   */
  async list(params?: ListParams): Promise<Stream[]> {
    const response = await this.client.request<{ items: Stream[] }>(
      'GET',
      '/streams',
      { params }
    );
    return response.items;
  }

  /**
   * Get a specific stream by ID
   */
  async get(streamId: string): Promise<Stream> {
    return await this.client.request<Stream>(
      'GET',
      `/streams/${streamId}`
    );
  }
}

export class EventsResource extends BaseResource {
  /**
   * List events
   */
  async list(params?: ListParams): Promise<Event[]> {
    const response = await this.client.request<{ items: Event[] }>(
      'GET',
      '/events',
      { params }
    );
    return response.items;
  }

  /**
   * Get a specific event by ID
   */
  async get(eventId: string): Promise<Event> {
    return await this.client.request<Event>(
      'GET',
      `/events/${eventId}`
    );
  }

  /**
   * Cluster related events
   */
  async cluster(
    eventIds: string[],
    threshold: number = 0.7
  ): Promise<EventCluster[]> {
    const response = await this.client.request<{ clusters: EventCluster[] }>(
      'POST',
      '/events/cluster',
      {
        data: {
          event_ids: eventIds,
          threshold,
        },
      }
    );
    return response.clusters;
  }
}

export class WebhooksResource extends BaseResource {
  /**
   * List all webhooks
   */
  async list(): Promise<Webhook[]> {
    const response = await this.client.request<{ items: Webhook[] }>(
      'GET',
      '/webhooks'
    );
    return response.items;
  }

  /**
   * Create a new webhook
   */
  async create(params: {
    url: string;
    events: string[];
    active?: boolean;
  }): Promise<Webhook> {
    return await this.client.request<Webhook>(
      'POST',
      '/webhooks',
      { data: params }
    );
  }

  /**
   * Get a specific webhook
   */
  async get(webhookId: string): Promise<Webhook> {
    return await this.client.request<Webhook>(
      'GET',
      `/webhooks/${webhookId}`
    );
  }

  /**
   * Update a webhook
   */
  async update(
    webhookId: string,
    params: {
      url?: string;
      events?: string[];
      active?: boolean;
    }
  ): Promise<Webhook> {
    return await this.client.request<Webhook>(
      'PATCH',
      `/webhooks/${webhookId}`,
      { data: params }
    );
  }

  /**
   * Delete a webhook
   */
  async delete(webhookId: string): Promise<void> {
    await this.client.request(
      'DELETE',
      `/webhooks/${webhookId}`
    );
  }

  /**
   * Test a webhook
   */
  async test(webhookId: string): Promise<WebhookEvent> {
    return await this.client.request<WebhookEvent>(
      'POST',
      `/webhooks/${webhookId}/test`
    );
  }
}