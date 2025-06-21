
import React from 'react';
import FollowButton from './FollowButton';
import MessageButton from '@/components/messaging/MessageButton';
import UserModerationActions from './UserModerationActions';
import { Button } from '@/components/ui/button';
import { Edit3 } from 'lucide-react';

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
      <UserModerationActions 
        userId={targetUserId} 
        username={username}
      />
    </div>
  );
};

export default ProfileActions;
