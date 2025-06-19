
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAdminRoles, UserRole } from '@/hooks/useAdminRoles';
import { Search } from 'lucide-react';

interface AddRoleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface UserProfile {
  id: string;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
}

const AddRoleDialog = ({ open, onOpenChange }: AddRoleDialogProps) => {
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [selectedRole, setSelectedRole] = useState<UserRole | ''>('');
  const [searchTerm, setSearchTerm] = useState('');
  
  const { assignRole, isAssigning } = useAdminRoles();

  const { data: users = [] } = useQuery({
    queryKey: ['users-for-role-assignment'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, username, full_name, avatar_url')
        .order('full_name');

      if (error) throw error;
      return data as UserProfile[];
    },
    enabled: open
  });

  const filteredUsers = users.filter(user => {
    const searchLower = searchTerm.toLowerCase();
    return (
      user.username?.toLowerCase().includes(searchLower) ||
      user.full_name?.toLowerCase().includes(searchLower)
    );
  });

  const getInitials = (name: string | null) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUserId && selectedRole) {
      assignRole({ userId: selectedUserId, role: selectedRole as UserRole });
      setSelectedUserId('');
      setSelectedRole('');
      setSearchTerm('');
      onOpenChange(false);
    }
  };

  const handleRoleChange = (value: string) => {
    setSelectedRole(value as UserRole);
  };

  const selectedUser = users.find(user => user.id === selectedUserId);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Role to User</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="user-search">Select User</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                id="user-search"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {searchTerm && (
              <div className="max-h-40 overflow-y-auto border rounded-md bg-white">
                {filteredUsers.map((user) => (
                  <div
                    key={user.id}
                    className={`flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer ${
                      selectedUserId === user.id ? 'bg-blue-50' : ''
                    }`}
                    onClick={() => {
                      setSelectedUserId(user.id);
                      setSearchTerm(user.full_name || user.username || '');
                    }}
                  >
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={user.avatar_url || ''} />
                      <AvatarFallback className="text-xs">
                        {getInitials(user.full_name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium text-sm">
                        {user.full_name || user.username || 'Unknown User'}
                      </div>
                      {user.username && (
                        <div className="text-xs text-gray-500">@{user.username}</div>
                      )}
                    </div>
                  </div>
                ))}
                {filteredUsers.length === 0 && (
                  <div className="p-3 text-sm text-gray-500 text-center">
                    No users found
                  </div>
                )}
              </div>
            )}

            {selectedUser && (
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-md">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={selectedUser.avatar_url || ''} />
                  <AvatarFallback className="text-xs">
                    {getInitials(selectedUser.full_name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium text-sm">
                    {selectedUser.full_name || selectedUser.username || 'Unknown User'}
                  </div>
                  {selectedUser.username && (
                    <div className="text-xs text-gray-500">@{selectedUser.username}</div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Select value={selectedRole} onValueChange={handleRoleChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="moderator">Moderator</SelectItem>
                <SelectItem value="user">User</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!selectedUserId || !selectedRole || isAssigning}
              className="flex-1"
            >
              {isAssigning ? 'Assigning...' : 'Assign Role'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddRoleDialog;
