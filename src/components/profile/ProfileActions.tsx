
import React from 'react';
import FollowButton from './FollowButton';
import MessageButton from '@/components/messaging/MessageButton';
import FlagUserDialog from './FlagUserDialog';
import BlockUserButton from './BlockUserButton';
import { Button } from '@/components/ui/button';
import { Edit3, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ProfileActionsProps {
  isOwnProfile: boolean;
  targetUserId?: string;
  username?: string;
  onEditProfile?: () => void;
  onStartConversation?: (userId: string) => void;
}

const ProfileActions: React.FC<ProfileActionsProps> = ({
  isOwnProfile,
  targetUserId,
  username,
  onEditProfile,
  onStartConversation
}) => {
  if (isOwnProfile) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={onEditProfile}
        className="flex items-center space-x-2"
      >
        <Edit3 className="w-4 h-4" />
        <span>Edit Profile</span>
      </Button>
    );
  }

  if (!targetUserId) return null;

  return (
    <div className="flex items-center space-x-2">
      {onStartConversation && (
        <MessageButton
          userId={targetUserId}
          onStartConversation={onStartConversation}
        />
      )}
      <FollowButton userId={targetUserId} />
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <FlagUserDialog userId={targetUserId} username={username}>
            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
              Report User
            </DropdownMenuItem>
          </FlagUserDialog>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="p-0">
            <BlockUserButton userId={targetUserId} username={username} />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default ProfileActions;
