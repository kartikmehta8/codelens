import type {
  PricingPlan,
  Repository,
  Review,
  TeamMember,
  Integration,
  ActivityItem,
} from '@/types';

export const SITE_CONFIG = {
  name: 'CodeLens',
  description: 'AI-powered code review that helps teams ship better code, faster.',
  url: 'https://codelens.dev',
};

export const NAV_LINKS = [
  { href: '/#features', label: 'Features' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/#testimonials', label: 'Testimonials' },
  { href: '/docs', label: 'Docs' },
];

export const FOOTER_LINKS = {
  product: [
    { href: '/#features', label: 'Features' },
    { href: '/#pricing', label: 'Pricing' },
    { href: '/integrations', label: 'Integrations' },
    { href: '/changelog', label: 'Changelog' },
  ],
  company: [
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
    { href: '/careers', label: 'Careers' },
    { href: '/contact', label: 'Contact' },
  ],
  resources: [
    { href: '/docs', label: 'Documentation' },
    { href: '/api', label: 'API Reference' },
    { href: '/status', label: 'Status' },
    { href: '/support', label: 'Support' },
  ],
  legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/security', label: 'Security' },
  ],
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    description: 'Perfect for personal projects and small teams getting started.',
    price: 0,
    interval: 'month',
    features: [
      'Up to 3 repositories',
      '100 reviews per month',
      'Basic code analysis',
      'GitHub integration',
      'Community support',
    ],
    cta: 'Get Started',
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For growing teams that need advanced features and more capacity.',
    price: 29,
    interval: 'month',
    features: [
      'Unlimited repositories',
      'Unlimited reviews',
      'Advanced AI analysis',
      'All integrations',
      'Custom review rules',
      'Priority support',
      'Team analytics',
    ],
    highlighted: true,
    cta: 'Start Free Trial',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For large organizations with custom security and compliance needs.',
    price: 99,
    interval: 'month',
    features: [
      'Everything in Pro',
      'SSO / SAML',
      'Custom SLA',
      'Dedicated support',
      'On-premise option',
      'Audit logs',
      'Custom integrations',
      'Training sessions',
    ],
    cta: 'Contact Sales',
  },
];

export const MOCK_REPOSITORIES: Repository[] = [
  {
    id: '1',
    name: 'frontend-app',
    fullName: 'acme/frontend-app',
    provider: 'github',
    isPrivate: false,
    lastReviewAt: '2024-01-15T10:30:00Z',
    reviewCount: 145,
    issueCount: 12,
  },
  {
    id: '2',
    name: 'api-service',
    fullName: 'acme/api-service',
    provider: 'github',
    isPrivate: true,
    lastReviewAt: '2024-01-15T09:15:00Z',
    reviewCount: 89,
    issueCount: 5,
  },
  {
    id: '3',
    name: 'mobile-app',
    fullName: 'acme/mobile-app',
    provider: 'gitlab',
    isPrivate: true,
    lastReviewAt: '2024-01-14T16:45:00Z',
    reviewCount: 67,
    issueCount: 8,
  },
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: '1',
    repositoryId: '1',
    repositoryName: 'frontend-app',
    pullRequestNumber: 234,
    pullRequestTitle: 'Add user authentication flow',
    status: 'completed',
    issuesFound: 3,
    suggestionsCount: 7,
    createdAt: '2024-01-15T10:30:00Z',
    completedAt: '2024-01-15T10:32:00Z',
  },
  {
    id: '2',
    repositoryId: '2',
    repositoryName: 'api-service',
    pullRequestNumber: 156,
    pullRequestTitle: 'Implement rate limiting middleware',
    status: 'in_progress',
    issuesFound: 0,
    suggestionsCount: 0,
    createdAt: '2024-01-15T10:35:00Z',
  },
  {
    id: '3',
    repositoryId: '1',
    repositoryName: 'frontend-app',
    pullRequestNumber: 233,
    pullRequestTitle: 'Fix responsive layout issues',
    status: 'completed',
    issuesFound: 1,
    suggestionsCount: 4,
    createdAt: '2024-01-15T09:00:00Z',
    completedAt: '2024-01-15T09:02:00Z',
  },
];

export const MOCK_TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    user: {
      id: 'u1',
      name: 'John Doe',
      email: 'john@acme.com',
      avatar: '/avatars/john.jpg',
      role: 'owner',
    },
    role: 'owner',
    joinedAt: '2023-06-01T00:00:00Z',
    lastActiveAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    user: {
      id: 'u2',
      name: 'Jane Smith',
      email: 'jane@acme.com',
      avatar: '/avatars/jane.jpg',
      role: 'admin',
    },
    role: 'admin',
    joinedAt: '2023-07-15T00:00:00Z',
    lastActiveAt: '2024-01-15T09:30:00Z',
  },
  {
    id: '3',
    user: {
      id: 'u3',
      name: 'Bob Johnson',
      email: 'bob@acme.com',
      role: 'member',
    },
    role: 'member',
    joinedAt: '2023-09-01T00:00:00Z',
    lastActiveAt: '2024-01-14T15:00:00Z',
  },
];

export const MOCK_INTEGRATIONS: Integration[] = [
  {
    id: '1',
    provider: 'github',
    status: 'connected',
    connectedAt: '2023-06-01T00:00:00Z',
    accountName: 'acme-org',
  },
  {
    id: '2',
    provider: 'gitlab',
    status: 'connected',
    connectedAt: '2023-08-15T00:00:00Z',
    accountName: 'acme-group',
  },
  {
    id: '3',
    provider: 'bitbucket',
    status: 'disconnected',
  },
  {
    id: '4',
    provider: 'slack',
    status: 'connected',
    connectedAt: '2023-09-01T00:00:00Z',
    accountName: 'ACME Workspace',
  },
  {
    id: '5',
    provider: 'jira',
    status: 'disconnected',
  },
];

export const MOCK_ACTIVITY: ActivityItem[] = [
  {
    id: '1',
    type: 'review',
    title: 'Review completed',
    description: 'PR #234 - Add user authentication flow',
    timestamp: '2024-01-15T10:32:00Z',
    repository: 'frontend-app',
  },
  {
    id: '2',
    type: 'issue',
    title: 'Security issue detected',
    description: 'Potential SQL injection vulnerability found',
    timestamp: '2024-01-15T10:31:00Z',
    repository: 'api-service',
  },
  {
    id: '3',
    type: 'team',
    title: 'New team member',
    description: 'Sarah Wilson joined the team',
    timestamp: '2024-01-15T09:00:00Z',
  },
  {
    id: '4',
    type: 'integration',
    title: 'Integration connected',
    description: 'Slack workspace connected successfully',
    timestamp: '2024-01-14T16:00:00Z',
  },
];

export const FEATURES = [
  {
    title: 'AI-Powered Reviews',
    description:
      'Our advanced AI analyzes your code for bugs, security vulnerabilities, and best practice violations.',
    icon: 'brain',
  },
  {
    title: 'Instant Feedback',
    description:
      'Get detailed feedback on every pull request within seconds, not hours. Ship faster with confidence.',
    icon: 'zap',
  },
  {
    title: 'Smart Suggestions',
    description:
      'Receive actionable suggestions with code examples to fix issues and improve code quality.',
    icon: 'lightbulb',
  },
  {
    title: 'Team Analytics',
    description: 'Track code quality trends, review metrics, and team performance over time.',
    icon: 'chart',
  },
  {
    title: 'Custom Rules',
    description: 'Define your own review rules and coding standards that match your team workflow.',
    icon: 'settings',
  },
  {
    title: 'Seamless Integration',
    description: 'Works with GitHub, GitLab, Bitbucket, and integrates with Slack, Jira, and more.',
    icon: 'plug',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "CodeLens has transformed our code review process. We've reduced review time by 60% while catching more bugs than ever.",
    author: 'Sarah Chen',
    role: 'Engineering Lead',
    company: 'TechCorp',
    avatar: '/testimonials/sarah.jpg',
  },
  {
    quote:
      "The AI suggestions are incredibly accurate. It's like having a senior engineer review every line of code.",
    author: 'Michael Roberts',
    role: 'CTO',
    company: 'StartupXYZ',
    avatar: '/testimonials/michael.jpg',
  },
  {
    quote:
      'We onboarded our entire team in minutes. The GitHub integration just works. Highly recommended!',
    author: 'Emily Watson',
    role: 'VP Engineering',
    company: 'ScaleUp Inc',
    avatar: '/testimonials/emily.jpg',
  },
];

export const STATS = [
  { value: '10M+', label: 'Reviews Completed' },
  { value: '500K+', label: 'Issues Detected' },
  { value: '50K+', label: 'Developers' },
  { value: '99.9%', label: 'Uptime' },
];
