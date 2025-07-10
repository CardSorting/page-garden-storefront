ALTER TABLE public.apps
ADD CONSTRAINT apps_user_id_fkey
FOREIGN KEY (user_id)
REFERENCES public.profiles(id);
