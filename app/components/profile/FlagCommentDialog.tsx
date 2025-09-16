
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Flag } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';

interface FlagCommentDialogProps {
  commentId: string;
  children?: React.ReactNode;
}

type FlagReason = 'spam' | 'harassment' | 'inappropriate_content' | 'misinformation' | 'other';

const FlagCommentDialog: React.FC<FlagCommentDialogProps> = ({ commentId, children }) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<FlagReason>('spam');
  const [details, setDetails] = useState('');

  const flagReasons: { value: FlagReason; label: string; description: string }[] = [
    {
      value: 'spam',
      label: 'Spam',
      description: 'Unwanted promotional content or repetitive posts'
    },
    {
      value: 'harassment',
      label: 'Harassment',
      description: 'Bullying, threats, or abusive behavior'
    },
    {
      value: 'inappropriate_content',
      label: 'Inappropriate Content',
      description: 'Content violating community guidelines'
    },
    {
      value: 'misinformation',
      label: 'Misinformation',
      description: 'False or misleading information'
    },
    {
      value: 'other',
      label: 'Other',
      description: 'Other policy violations'
    }
  ];

  const flagCommentMutation = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('User must be authenticated');

      const { error } = await supabase
        .from('comment_flags')
        .insert({
          comment_id: commentId,
          flagger_id: user.id,
          reason
        });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments'] });
      toast({
        title: "Comment flagged",
        description: "Thank you for reporting this comment. We'll review your report."
      });
      setOpen(false);
      setDetails('');
      setReason('spam');
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to flag comment",
        variant: "destructive"
      });
    }
  });

  if (!user) return null;

  const handleSubmit = () => {
    flagCommentMutation.mutate();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button variant="ghost" size="sm">
            <Flag className="w-3 h-3" />
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Report Comment</DialogTitle>
          <DialogDescription>
            Help us keep the community safe by reporting this comment for policy violations.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="reason">Reason for reporting</Label>
            <RadioGroup
              value={reason}
              onValueChange={(value) => setReason(value as FlagReason)}
              className="mt-2"
            >
              {flagReasons.map((flagReason) => (
                <div key={flagReason.value} className="flex items-start space-x-2">
                  <RadioGroupItem value={flagReason.value} id={flagReason.value} className="mt-1" />
                  <div className="flex-1 min-w-0">
                    <Label htmlFor={flagReason.value} className="text-sm font-medium">
                      {flagReason.label}
                    </Label>
                    <p className="text-xs text-gray-500 mt-1">{flagReason.description}</p>
                  </div>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={flagCommentMutation.isPending}>
              {flagCommentMutation.isPending ? 'Reporting...' : 'Submit Report'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FlagCommentDialog;
