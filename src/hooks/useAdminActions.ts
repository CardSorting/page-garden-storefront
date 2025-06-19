
import { useAdminActionsLog } from './useAdminActionsLog';
import { useAppModeration } from './useAppModeration';
import { useCommentModeration } from './useCommentModeration';

export type { AdminAction } from './useAdminActionsLog';

export const useAdminActions = () => {
  const { adminActions, isLoading } = useAdminActionsLog();
  const { featureApp, hideApp, isUpdatingApp } = useAppModeration();
  const { deleteComment, isUpdatingComment } = useCommentModeration();

  return {
    adminActions,
    isLoading,
    featureApp,
    hideApp,
    deleteComment,
    isUpdating: isUpdatingApp || isUpdatingComment
  };
};
