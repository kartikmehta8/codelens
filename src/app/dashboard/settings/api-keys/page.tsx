'use client';

import { useState } from 'react';
import { Plus, Copy, Trash2, Eye, EyeOff, Key } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const mockApiKeys = [
  {
    id: '1',
    name: 'Production',
    key: 'cl_live_****************************Xy7z',
    createdAt: '2024-01-01',
    lastUsed: '2024-01-15',
  },
  {
    id: '2',
    name: 'Development',
    key: 'cl_test_****************************Ab3c',
    createdAt: '2024-01-05',
    lastUsed: '2024-01-14',
  },
];

export default function ApiKeysSettingsPage() {
  const [showKey, setShowKey] = useState<string | null>(null);

  const handleCopy = (key: string) => {
    navigator.clipboard.writeText(key);
    toast.success('API key copied', {
      description: 'The API key has been copied to your clipboard.',
    });
  };

  const handleDelete = (name: string) => {
    toast.success('API key deleted', {
      description: `The "${name}" API key has been revoked.`,
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>API Keys</CardTitle>
              <CardDescription>Manage API keys for accessing the CodeLens API</CardDescription>
            </div>
            <CreateApiKeyDialog />
          </div>
        </CardHeader>
        <CardContent>
          <div className="divide-y">
            {mockApiKeys.map((apiKey) => (
              <div
                key={apiKey.id}
                className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-muted flex h-10 w-10 items-center justify-center rounded-lg">
                    <Key className="text-muted-foreground h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">{apiKey.name}</p>
                    <div className="flex items-center gap-2">
                      <code className="text-muted-foreground text-sm">
                        {showKey === apiKey.id ? 'cl_live_a1b2c3d4e5f6g7h8i9j0Xy7z' : apiKey.key}
                      </code>
                      <button
                        onClick={() => setShowKey(showKey === apiKey.id ? null : apiKey.id)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        {showKey === apiKey.id ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-sm">
                    Last used: {apiKey.lastUsed}
                  </span>
                  <Button variant="ghost" size="icon" onClick={() => handleCopy(apiKey.key)}>
                    <Copy className="h-4 w-4" />
                  </Button>
                  <DeleteKeyDialog name={apiKey.name} onDelete={() => handleDelete(apiKey.name)} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>API Documentation</CardTitle>
          <CardDescription>Learn how to use the CodeLens API</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-muted rounded-lg p-4">
            <p className="mb-2 text-sm font-medium">Example request</p>
            <pre className="bg-card overflow-x-auto rounded p-3 text-sm">
              <code>{`curl -X POST https://api.codelens.dev/v1/reviews \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"repository": "owner/repo", "pr": 123}'`}</code>
            </pre>
          </div>
          <Button variant="link" className="mt-4 px-0">
            View full documentation
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function CreateApiKeyDialog() {
  const [name, setName] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [newKey, setNewKey] = useState<string | null>(null);

  const handleCreate = () => {
    const generatedKey = 'cl_live_' + Math.random().toString(36).substring(2, 32);
    setNewKey(generatedKey);
    toast.success('API key created', {
      description: "Make sure to copy your API key now. You won't be able to see it again.",
    });
  };

  const handleCopy = () => {
    if (newKey) {
      navigator.clipboard.writeText(newKey);
      toast.success('Copied to clipboard');
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setName('');
    setNewKey(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create API Key
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{newKey ? 'Your New API Key' : 'Create API Key'}</DialogTitle>
          <DialogDescription>
            {newKey
              ? "Make sure to copy your API key. You won't be able to see it again."
              : 'Give your API key a name to help you identify it later.'}
          </DialogDescription>
        </DialogHeader>
        {newKey ? (
          <div className="space-y-4 pt-4">
            <div className="bg-muted flex items-center gap-2 rounded-lg p-3">
              <code className="flex-1 text-sm break-all">{newKey}</code>
              <Button variant="ghost" size="icon" onClick={handleCopy}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="keyName">Key name</Label>
              <Input
                id="keyName"
                placeholder="e.g., Production, CI/CD"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>
        )}
        <DialogFooter>
          {newKey ? (
            <Button onClick={handleClose}>Done</Button>
          ) : (
            <>
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreate} disabled={!name}>
                Create Key
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function DeleteKeyDialog({ name, onDelete }: { name: string; onDelete: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Trash2 className="text-destructive h-4 w-4" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete API Key</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete the &quot;{name}&quot; API key? This action cannot be
            undone and any applications using this key will stop working.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onDelete}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
