'use client';

import { useState } from 'react';
import { Plus, MoreVertical, Mail, Shield, User, Crown } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MOCK_TEAM_MEMBERS } from '@/lib/constants';
import type { TeamMember } from '@/types';

const roleConfig = {
  owner: { icon: Crown, label: 'Owner', color: 'bg-yellow-100 text-yellow-700' },
  admin: { icon: Shield, label: 'Admin', color: 'bg-blue-100 text-blue-700' },
  member: { icon: User, label: 'Member', color: 'bg-green-100 text-green-700' },
  viewer: { icon: User, label: 'Viewer', color: 'bg-gray-100 text-gray-700' },
};

export default function TeamPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Team</h1>
          <p className="text-muted-foreground">Manage your team members and their roles</p>
        </div>
        <InviteMemberDialog />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
          <CardDescription>{MOCK_TEAM_MEMBERS.length} members in your workspace</CardDescription>
        </CardHeader>
        <CardContent className="divide-y">
          {MOCK_TEAM_MEMBERS.map((member) => (
            <TeamMemberRow key={member.id} member={member} />
          ))}
        </CardContent>
      </Card>

      <PendingInvites />
    </div>
  );
}

function TeamMemberRow({ member }: { member: TeamMember }) {
  const config = roleConfig[member.role];
  const initials = member.user.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  const handleRoleChange = (newRole: string) => {
    toast.success('Role updated', {
      description: `${member.user.name} is now a ${newRole}.`,
    });
  };

  const handleRemove = () => {
    toast.success('Member removed', {
      description: `${member.user.name} has been removed from the team.`,
    });
  };

  return (
    <div className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarFallback className="bg-primary/10 text-primary">{initials}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium">{member.user.name}</p>
          <p className="text-muted-foreground text-sm">{member.user.email}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Badge className={config.color}>{config.label}</Badge>
        {member.role !== 'owner' && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleRoleChange('admin')}>
                Make Admin
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleRoleChange('member')}>
                Make Member
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleRoleChange('viewer')}>
                Make Viewer
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive" onClick={handleRemove}>
                Remove from team
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </div>
  );
}

function InviteMemberDialog() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('member');
  const [isOpen, setIsOpen] = useState(false);

  const handleInvite = () => {
    toast.success('Invitation sent!', {
      description: `An invitation has been sent to ${email}.`,
    });
    setEmail('');
    setRole('member');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Invite Member
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite Team Member</DialogTitle>
          <DialogDescription>
            Send an invitation to join your workspace. They will receive an email with a link to
            accept.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              type="email"
              placeholder="colleague@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin - Full access</SelectItem>
                <SelectItem value="member">Member - Can review code</SelectItem>
                <SelectItem value="viewer">Viewer - Read-only access</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleInvite} disabled={!email}>
            Send Invitation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function PendingInvites() {
  const pendingInvites = [
    { email: 'sarah@company.com', role: 'member', sentAt: '2024-01-14' },
    { email: 'mike@company.com', role: 'viewer', sentAt: '2024-01-13' },
  ];

  const handleResend = (email: string) => {
    toast.success('Invitation resent', {
      description: `A new invitation has been sent to ${email}.`,
    });
  };

  const handleCancel = (email: string) => {
    toast.success('Invitation cancelled', {
      description: `The invitation to ${email} has been revoked.`,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Invitations</CardTitle>
        <CardDescription>Invitations waiting for acceptance</CardDescription>
      </CardHeader>
      <CardContent className="divide-y">
        {pendingInvites.map((invite) => (
          <div
            key={invite.email}
            className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
          >
            <div className="flex items-center gap-3">
              <div className="bg-muted flex h-10 w-10 items-center justify-center rounded-full">
                <Mail className="text-muted-foreground h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">{invite.email}</p>
                <p className="text-muted-foreground text-sm">
                  Invited as {invite.role} on {invite.sentAt}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => handleResend(invite.email)}>
                Resend
              </Button>
              <Button variant="ghost" size="sm" onClick={() => handleCancel(invite.email)}>
                Cancel
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
