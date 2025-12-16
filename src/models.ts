export interface Stream {
  id: string;
  title: string;
  category: string;
  importance: string;
  sourceCount: number;
  lastUpdated: string;
  metadata?: Record<string, any>;
}

export interface Event {
  id: string;
  title: string;
  summary: string;
  category: string;
  importanceLevel: string;
  verificationScore: number;
  sourceCount: number;
  firstSeen: string;
  lastUpdated: string;
  sources?: Array<{
    url: string;
    title: string;
    platform: string;
  }>;
  metadata?: Record<string, any>;
}

export interface EventCluster {
  clusterId: string;
  eventIds: string[];
  similarityScore: number;
  commonTopics: string[];
  summary: string;
}

export interface Webhook {
  id: string;
  url: string;
  events: string[];
  active: boolean;
  createdAt: string;
  updatedAt: string;
  lastTriggered?: string;
  failureCount: number;
}

export interface WebhookEvent {
  eventId: string;
  webhookId: string;
  eventType: string;
  payload: Record<string, any>;
  status: 'pending' | 'success' | 'failed';
  attempts: number;
  timestamp: string;
}