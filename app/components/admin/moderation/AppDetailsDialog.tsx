import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

interface App {
  id: string;
  name: string;
  description: string;
  long_description?: string;
  image_url?: string;
  owner?: {
    name: string;
    avatar?: string;
  };
  category: string;
  is_featured: boolean;
  is_hidden: boolean;
  is_approved: boolean;
  created_at: string;
  github_url: string;
  demo_url: string | null;
  technologies?: string[];
  data_safety?: {
    collects_data: boolean;
    data_collected?: string[];
    data_shared?: string[];
  };
}

interface AppDetailsDialogProps {
  app: App;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const AppDetailsDialog = ({ app, isOpen, onOpenChange }: AppDetailsDialogProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{app.name}</DialogTitle>
          <DialogDescription>
            Submitted by {app.owner?.name} on {format(new Date(app.created_at), 'PPP')}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="font-semibold">Description</span>
            <p className="col-span-3">{app.description}</p>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="font-semibold">Long Description</span>
            <p className="col-span-3">{app.long_description || 'Not provided'}</p>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="font-semibold">Category</span>
            <p className="col-span-3">{app.category}</p>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="font-semibold">Technologies</span>
            <div className="col-span-3">
              {app.technologies?.length ? (
                app.technologies.map((tech) => <Badge key={tech}>{tech}</Badge>)
              ) : (
                'Not provided'
              )}
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="font-semibold">Data Safety</span>
            <div className="col-span-3">
              <p>Collects Data: {app.data_safety?.collects_data ? 'Yes' : 'No'}</p>
              {app.data_safety?.collects_data && (
                <>
                  <p>Data Collected: {app.data_safety.data_collected?.join(', ') || 'None'}</p>
                  <p>Data Shared: {app.data_safety.data_shared?.join(', ') || 'None'}</p>
                </>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AppDetailsDialog;
