
export const validateStep = (step: number, formData: any) => {
  const errors: Record<string, string> = {};

  if (step === 1) {
    if (!formData.name.trim()) errors.name = 'App name is required';
    if (!formData.description.trim()) errors.description = 'Description is required';
    if (formData.description.length < 20) errors.description = 'Description should be at least 20 characters';
  }

  if (step === 2) {
    if (!formData.demo_url.trim()) errors.demo_url = 'App URL is required';
    if (!formData.demo_url.includes('http')) errors.demo_url = 'Please enter a valid URL starting with http:// or https://';
  }

  if (step === 3) {
    if (!formData.screenshots || formData.screenshots.length === 0) {
      errors.screenshots = 'At least one screenshot is required';
    }
    if (!formData.icon_url) {
      errors.icon_url = 'App icon is required';
    }
  }

  return { errors, isValid: Object.keys(errors).length === 0 };
};
