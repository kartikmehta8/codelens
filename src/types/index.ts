export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'owner' | 'admin' | 'member' | 'viewer';
}

export interface Repository {
  id: string;
  name: string;
  fullName: string;
  provider: 'github' | 'gitlab' | 'bitbucket';
  isPrivate: boolean;
  lastReviewAt?: string;
  reviewCount: number;
  issueCount: number;
}

export interface Review {
  id: string;
  repositoryId: string;
  repositoryName: string;
  pullRequestNumber: number;
  pullRequestTitle: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  issuesFound: number;
  suggestionsCount: number;
  createdAt: string;
  completedAt?: string;
}

export interface TeamMember {
  id: string;
  user: User;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  joinedAt: string;
  lastActiveAt?: string;
}

export interface Integration {
  id: string;
  provider: 'github' | 'gitlab' | 'bitbucket' | 'slack' | 'jira';
  status: 'connected' | 'disconnected' | 'pending';
  connectedAt?: string;
  accountName?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export interface Notification {
  id: string;
  type: 'review_complete' | 'issue_found' | 'team_invite' | 'billing' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface ActivityItem {
  id: string;
  type: 'review' | 'issue' | 'suggestion' | 'comment' | 'integration' | 'team';
  title: string;
  description: string;
  timestamp: string;
  repository?: string;
  user?: User;
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  lastUsedAt?: string;
  createdAt: string;
  expiresAt?: string;
}
