export function validateEnquiry(input) {
  const values = {
    name: String(input.name ?? '').trim(),
    email: String(input.email ?? '').trim(),
    brief: String(input.brief ?? '').trim()
  };
  const errors = {};
  if (!values.name || values.name.length > 80) errors.name = 'Enter a name, up to 80 characters.';
  if (values.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter an email address such as alex@example.test.';
  }
  if (values.brief.length < 10 || values.brief.length > 600) {
    errors.brief = 'Describe the work in 10–600 characters.';
  }
  return { valid: Object.keys(errors).length === 0, values, errors };
}
