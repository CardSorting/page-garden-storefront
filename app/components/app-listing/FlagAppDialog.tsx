
import React, { useState } from 'react';
import { Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface FlagAppDialogProps {
  appId: string;
  appName: string;
}

const flagReasons = [
  { value: 'inappropriate_content', label: 'Inappropriate Content' },
  { value: 'spam', label: 'Spam' },
  { value: 'misleading', label: 'Misleading Information' },
  { value: 'copyright', label: 'Copyright Violation' },
  { value: 'malware', label: 'Malware/Security Risk' },
  { value: 'other', label: 'Other' }
];

export const FlagAppDialog: React.FC<FlagAppDialogProps> = ({ appId, appName }) => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to flag apps.",
        variant: "destructive"
      });
      return;
    }

    if (!reason) {
      toast({
        title: "Reason required",
        description: "Please select a reason for flagging this app.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Insert flag record into admin_actions table
      const { error } = await supabase
        .from('admin_actions')
        .insert({
          admin_id: user.id, // This will be the flagger, not necessarily an admin
          action_type: 'flag_app',
          target_type: 'app',
          target_id: appId,
          details: {
            reason,
            details: details.trim(),
            app_name: appName,
            flagged_by: user.id
          }
        });

      if (error) throw error;

      toast({
        title: "App flagged",
        description: "Thank you for your report. Our moderation team will review this app.",
      });

      setOpen(false);
      setReason('');
      setDetails('');
    } catch (error) {
      console.error('Error flagging app:', error);
      toast({
        title: "Error",
        description: "Failed to flag app. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="text-gray-600 hover:text-red-600 hover:bg-red-50"
        >
          <Flag className="w-4 h-4 mr-2" />
          Flag App
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Flag App</DialogTitle>
          <DialogDescription>
            Report this app to our moderation team. Please provide details about why you're flagging "{appName}".
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="reason">Reason for flagging</Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger>
                <SelectValue placeholder="Select a reason" />
              </SelectTrigger>
              <SelectContent>
                {flagReasons.map((flagReason) => (
                  <SelectItem key={flagReason.value} value={flagReason.value}>
                    {flagReason.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="details">Additional details (optional)</Label>
            <Textarea
              id="details"
              placeholder="Provide more context about why you're flagging this app..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting || !reason}>
            {isSubmitting ? 'Submitting...' : 'Submit Flag'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
