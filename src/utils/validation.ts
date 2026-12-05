export interface ReportFormValues {
  title: string;
  category: string;
  description: string;
  college: string;
  location: string;
  date: string;
  contactPreference: string;
  additionalDetails: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateImageFile(file: File): string | null {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    return 'Unsupported file format. Upload a JPG, PNG, or WebP image.';
  }
  const maxBytes = 3 * 1024 * 1024; // 3 MB
  if (file.size > maxBytes) {
    return 'File is too large. Please select an image under 3 MB.';
  }
  return null;
}

export function validateReportForm(values: ReportFormValues): ValidationErrors<ReportFormValues> {
  const errors: ValidationErrors<ReportFormValues> = {};

  if (!values.title.trim()) {
    errors.title = 'Please enter a clear item name.';
  } else if (values.title.trim().length < 3) {
    errors.title = 'Item name should be at least 3 characters.';
  }

  if (!values.category.trim()) {
    errors.category = 'Please choose a category.';
  }

  if (!values.description.trim()) {
    errors.description = 'Add a short description (color, brand, distinguishing marks).';
  } else if (values.description.trim().length < 12) {
    errors.description = 'Please provide at least 12 characters to help verify ownership.';
  }

  if (!values.college.trim()) {
    errors.college = 'Select the college campus.';
  }

  if (!values.location.trim()) {
    errors.location = 'Specify where on campus the item was lost or found.';
  }

  if (!values.date.trim()) {
    errors.date = 'Select the date this occurred.';
  } else {
    const selected = new Date(values.date);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (selected > tomorrow) {
      errors.date = 'Date cannot be in the future.';
    }
  }

  if (!values.contactPreference.trim()) {
    errors.contactPreference = 'Select a preferred handoff or contact method.';
  }

  return errors;
}

export function validateLoginForm(email: string, password: string): { email?: string; password?: string } {
  const errors: { email?: string; password?: string } = {};
  if (!email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!password.trim()) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  return errors;
}

export interface RegisterValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  college: string;
  role: string;
  agreeTerms: boolean;
}

export function validateRegisterForm(values: RegisterValues): ValidationErrors<RegisterValues> {
  const errors: ValidationErrors<RegisterValues> = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Enter your full name.';
  }
  if (!values.email.trim()) {
    errors.email = 'College or personal email is required.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!values.password || values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  if (!values.college.trim()) {
    errors.college = 'Select your Karnataka engineering college.';
  }
  if (!values.role.trim()) {
    errors.role = 'Choose Student or Faculty.';
  }
  if (!values.agreeTerms) {
    errors.agreeTerms = 'Please accept the prototype terms to continue.';
  }
  return errors;
}

export function validateClaimForm(proof: string, pickup: string): { proof?: string; pickup?: string } {
  const errors: { proof?: string; pickup?: string } = {};
  if (!proof.trim() || proof.trim().length < 15) {
    errors.proof = 'Please describe unique details (at least 15 characters) to verify ownership.';
  }
  if (!pickup.trim()) {
    errors.pickup = 'Select a preferred campus handoff option.';
  }
  return errors;
}
