
import React from 'react';
import { MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import FlagUserDialog from './FlagUserDialog';
import BlockUserButton from './BlockUserButton';

interface UserModerationActionsProps {
  userId: string;
  username?: string;
  size?: 'sm' | 'default' | 'lg';
  variant?: 'default' | 'outline' | 'ghost';
}

const UserModerationActions: React.FC<UserModerationActionsProps> = ({
  userId,
  username,
  size = 'sm',
  variant = 'outline'
}) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={variant} size={size}>
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <FlagUserDialog userId={userId} username={username}>
          <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
            Report User
          </DropdownMenuItem>
        </FlagUserDialog>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="p-0">
          <div className="w-full px-2 py-1">
            <BlockUserButton userId={userId} username={username} />
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserModerationActions;
