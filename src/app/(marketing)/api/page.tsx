import { Metadata } from 'next';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export const metadata: Metadata = {
  title: 'API Reference',
  description: 'Complete API reference for integrating with CodeLens.',
};

const endpoints = [
  {
    method: 'GET',
    path: '/v1/repositories',
    description: 'List all connected repositories',
    response: `{
  "data": [
    {
      "id": "repo_123",
      "name": "my-app",
      "full_name": "acme/my-app",
      "provider": "github",
      "private": true
    }
  ]
}`,
  },
  {
    method: 'POST',
    path: '/v1/reviews',
    description: 'Trigger a new code review',
    body: `{
  "repository": "acme/my-app",
  "pull_request": 123
}`,
    response: `{
  "id": "review_456",
  "status": "pending",
  "created_at": "2024-01-15T10:30:00Z"
}`,
  },
  {
    method: 'GET',
    path: '/v1/reviews/:id',
    description: 'Get review details and results',
    response: `{
  "id": "review_456",
  "status": "completed",
  "issues_found": 3,
  "suggestions": 7,
  "comments": [...]
}`,
  },
];

const methodColors = {
  GET: 'bg-green-100 text-green-700',
  POST: 'bg-blue-100 text-blue-700',
  PUT: 'bg-yellow-100 text-yellow-700',
  DELETE: 'bg-red-100 text-red-700',
};

export default function ApiReferencePage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">API Reference</h1>
          <p className="text-muted-foreground text-lg">
            Build custom integrations with the CodeLens API.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Authentication</CardTitle>
            <CardDescription>All API requests require an API key in the header.</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted overflow-x-auto rounded-lg p-4 text-sm">
              <code>Authorization: Bearer YOUR_API_KEY</code>
            </pre>
            <p className="text-muted-foreground mt-4 text-sm">
              Generate API keys in your{' '}
              <a href="/dashboard/settings/api-keys" className="text-primary hover:underline">
                dashboard settings
              </a>
              .
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Base URL</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted overflow-x-auto rounded-lg p-4 text-sm">
              <code>https://api.codelens.dev</code>
            </pre>
          </CardContent>
        </Card>

        <h2 className="mb-6 text-2xl font-bold">Endpoints</h2>

        <div className="space-y-6">
          {endpoints.map((endpoint) => (
            <Card key={`${endpoint.method}-${endpoint.path}`}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Badge className={methodColors[endpoint.method as keyof typeof methodColors]}>
                    {endpoint.method}
                  </Badge>
                  <code className="text-sm">{endpoint.path}</code>
                </div>
                <CardDescription>{endpoint.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="response">
                  <TabsList>
                    {endpoint.body && <TabsTrigger value="body">Request Body</TabsTrigger>}
                    <TabsTrigger value="response">Response</TabsTrigger>
                  </TabsList>
                  {endpoint.body && (
                    <TabsContent value="body">
                      <pre className="bg-muted overflow-x-auto rounded-lg p-4 text-sm">
                        <code>{endpoint.body}</code>
                      </pre>
                    </TabsContent>
                  )}
                  <TabsContent value="response">
                    <pre className="bg-muted overflow-x-auto rounded-lg p-4 text-sm">
                      <code>{endpoint.response}</code>
                    </pre>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Rate Limits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-muted-foreground space-y-2 text-sm">
              <p>
                <strong className="text-foreground">Free plan:</strong> 100 requests/hour
              </p>
              <p>
                <strong className="text-foreground">Pro plan:</strong> 1,000 requests/hour
              </p>
              <p>
                <strong className="text-foreground">Enterprise:</strong> Custom limits available
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
