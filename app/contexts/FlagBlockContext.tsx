
import React, { createContext, useContext, useState, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { FlagBlockService } from '@/services/flagBlockService';

interface FlagBlockState {
  blockedUsers: Set<string>;
  flaggedUsers: Set<string>;
}

interface FlagBlockContextType {
  isUserBlocked: (userId: string) => boolean;
  isUserFlagged: (userId: string) => boolean;
  addBlockedUser: (userId: string) => void;
  removeBlockedUser: (userId: string) => void;
  addFlaggedUser: (userId: string) => void;
  refreshBlockedUsers: () => Promise<void>;
  canInteractWithUser: (userId: string) => boolean;
}

const FlagBlockContext = createContext<FlagBlockContextType | undefined>(undefined);

export const FlagBlockProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [state, setState] = useState<FlagBlockState>({
    blockedUsers: new Set(),
    flaggedUsers: new Set()
  });

  const isUserBlocked = useCallback((userId: string) => {
    return state.blockedUsers.has(userId);
  }, [state.blockedUsers]);

  const isUserFlagged = useCallback((userId: string) => {
    return state.flaggedUsers.has(userId);
  }, [state.flaggedUsers]);

  const addBlockedUser = useCallback((userId: string) => {
    setState(prev => ({
      ...prev,
      blockedUsers: new Set([...prev.blockedUsers, userId])
    }));
  }, []);

  const removeBlockedUser = useCallback((userId: string) => {
    setState(prev => {
      const newBlockedUsers = new Set(prev.blockedUsers);
      newBlockedUsers.delete(userId);
      return {
        ...prev,
        blockedUsers: newBlockedUsers
      };
    });
  }, []);

  const addFlaggedUser = useCallback((userId: string) => {
    setState(prev => ({
      ...prev,
      flaggedUsers: new Set([...prev.flaggedUsers, userId])
    }));
  }, []);

  const refreshBlockedUsers = useCallback(async () => {
    if (!user) return;

    try {
      const blockedUsers = await FlagBlockService.getBlockedUsers(user.id);
      const blockedUserIds = new Set(blockedUsers.map(block => block.blocked_user_id));
      
      setState(prev => ({
        ...prev,
        blockedUsers: blockedUserIds
      }));
    } catch (error) {
      console.error('Failed to refresh blocked users:', error);
    }
  }, [user]);

  const canInteractWithUser = useCallback((userId: string) => {
    if (!user) return false;
    return FlagBlockService.canInteractWithUser(user.id, userId) && !isUserBlocked(userId);
  }, [user, isUserBlocked]);

  const value: FlagBlockContextType = {
    isUserBlocked,
    isUserFlagged,
    addBlockedUser,
    removeBlockedUser,
    addFlaggedUser,
    refreshBlockedUsers,
    canInteractWithUser
  };

  return (
    <FlagBlockContext.Provider value={value}>
      {children}
    </FlagBlockContext.Provider>
  );
};

export const useFlagBlock = () => {
  const context = useContext(FlagBlockContext);
  if (context === undefined) {
    throw new Error('useFlagBlock must be used within a FlagBlockProvider');
  }
  return context;
};
