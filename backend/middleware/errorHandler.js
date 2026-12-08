// Handles Express errors safely without exposing stack traces or internal details to clients.
export function errorHandler(err, _req, res, _next) {
  if (err?.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'Each image must be 5MB or smaller.' });
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({ message: 'You can upload up to 10 images at once.' });
    }
    return res.status(400).json({ message: 'Invalid file upload request.' });
  }

  if (err?.name === 'ZodError') {
    const firstIssue = err.issues?.[0]?.message || 'Invalid input provided';
    return res.status(400).json({ message: firstIssue });
  }

  const statusCode = err?.statusCode || 500;
  const safeMessage =
    statusCode < 500 && err?.message ? err.message : 'Something went wrong. Please try again.';

  if (statusCode >= 500) {
    console.error('Server error:', err?.message || 'Unexpected error');
  }

  res.status(statusCode).json({ message: safeMessage });
}
