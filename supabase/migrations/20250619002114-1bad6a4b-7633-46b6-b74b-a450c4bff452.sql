
-- Assign admin role to the specified user
INSERT INTO public.user_roles (
  user_id,
  role,
  assigned_at
) VALUES (
  '85e7eedf-17b9-493e-a4b5-453b0b6c067c',
  'admin',
  now()
)
ON CONFLICT (user_id, role) DO NOTHING;
