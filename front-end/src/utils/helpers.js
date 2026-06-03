export function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString();
}

export function getErrorMessage(error, fallback = 'Something went wrong.') {
  return error?.response?.data?.message || fallback;
}
