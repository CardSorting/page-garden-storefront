import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { UserCog, Trash2, Plus } from 'lucide-react';
import { useAdminRoles, UserRole } from '@/hooks/useAdminRoles';
import { format } from 'date-fns';
import AddRoleDialog from './AddRoleDialog';

const RoleManagement = () => {
  const { allUserRoles, rolesLoading, removeRole, isRemoving } = useAdminRoles();
  const [showAddRole, setShowAddRole] = useState(false);

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'admin':
        return 'destructive' as const;
      case 'moderator':
        return 'secondary' as const;
      default:
        return 'outline' as const;
    }
  };

  const getInitials = (name: string | null) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleRemoveRole = (roleId: string, userId: string, role: string) => {
    if (window.confirm(`Are you sure you want to remove the ${role} role?`)) {
      removeRole({ roleId, userId, role: role as UserRole });
    }
  };

  if (rolesLoading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-center h-32">
            <div className="text-gray-500">Loading roles...</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <UserCog className="w-5 h-5" />
              Role Assignments ({allUserRoles.length})
            </CardTitle>
            <Button onClick={() => setShowAddRole(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Assign Role
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Assigned Date</TableHead>
                  <TableHead>Assigned By</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allUserRoles.map((userRole) => (
                  <TableRow key={userRole.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={userRole.profiles?.avatar_url || ''} />
                          <AvatarFallback className="text-xs">
                            {getInitials(userRole.profiles?.full_name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">
                            {userRole.profiles?.full_name || userRole.profiles?.username || 'Unknown User'}
                          </div>
                          {userRole.profiles?.username && (
                            <div className="text-sm text-gray-500">@{userRole.profiles.username}</div>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getRoleBadgeVariant(userRole.role)}>
                        {userRole.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {format(new Date(userRole.assigned_at), 'MMM dd, yyyy HH:mm')}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-gray-500">
                        {userRole.assigned_by ? 'Admin' : 'System'}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveRole(userRole.id, userRole.user_id, userRole.role)}
                        disabled={isRemoving}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {allUserRoles.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                      No role assignments found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AddRoleDialog 
        open={showAddRole} 
        onOpenChange={setShowAddRole}
      />
    </div>
  );
};

export default RoleManagement;
