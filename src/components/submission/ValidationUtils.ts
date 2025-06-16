
export const validateStep = (step: number, formData: any) => {
  const errors: Record<string, string> = {};

  if (step === 1) {
    if (!formData.name.trim()) errors.name = 'App name is required';
    if (!formData.description.trim()) errors.description = 'Description is required';
    if (formData.description.length < 20) errors.description = 'Description should be at least 20 characters';
  }

  if (step === 2) {
    if (!formData.github_url.trim()) errors.github_url = 'GitHub repository URL is required';
    if (!formData.github_url.includes('github.com')) errors.github_url = 'Please enter a valid GitHub URL';
  }

  return { errors, isValid: Object.keys(errors).length === 0 };
};
