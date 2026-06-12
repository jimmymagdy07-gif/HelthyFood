import app from './app';

const PORT = process.env.PORT ?? 4000;

app.listen(PORT, () => {
  console.log(`\n🚀 صح وحلو Backend running on http://localhost:${PORT}`);
  console.log(`📚 Health: http://localhost:${PORT}/health`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV ?? 'development'}\n`);
});
