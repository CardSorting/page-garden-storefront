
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
import { useUserFlags, FlagReason } from '@/hooks/useUserFlags';

interface FlagUserDialogProps {
  userId: string;
  username?: string;
  children?: React.ReactNode;
}

const FlagUserDialog: React.FC<FlagUserDialogProps> = ({ userId, username, children }) => {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<FlagReason>('spam');
  const [details, setDetails] = useState('');
  const { flagUser, isLoading } = useUserFlags(userId);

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
      value: 'fake_profile',
      label: 'Fake Profile',
      description: 'Impersonation or false identity'
    },
    {
      value: 'other',
      label: 'Other',
      description: 'Other policy violations'
    }
  ];

  const handleSubmit = () => {
    flagUser(reason, details.trim() || undefined);
    setOpen(false);
    setDetails('');
    setReason('spam');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button variant="outline" size="sm">
            <Flag className="w-4 h-4 mr-2" />
            Report
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Report User</DialogTitle>
          <DialogDescription>
            Help us keep the community safe by reporting {username ? `@${username}` : 'this user'} for policy violations.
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

          <div>
            <Label htmlFor="details">Additional details (optional)</Label>
            <Textarea
              id="details"
              placeholder="Provide more context about this report..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={3}
              className="mt-1"
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={isLoading}>
              {isLoading ? 'Reporting...' : 'Submit Report'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FlagUserDialog;
