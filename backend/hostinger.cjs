// CommonJS entry point for Hostinger's LiteSpeed loader.
// Dynamic import avoids require() loading the backend's ESM graph directly.
import('./server.js')
  .then(({ startServer }) => {
    startServer();
  })
  .catch((err) => {
    console.error('Failed to start G6 Creations API:', err);
    process.exit(1);
  });
