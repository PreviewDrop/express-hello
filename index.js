const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (_req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PreviewDrop — Express sample</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 560px; margin: 80px auto; padding: 0 24px; color: #111; }
    a { color: #f97316; }
    code { background: #f4f4f5; padding: 2px 6px; border-radius: 4px; font-size: 13px; }
  </style>
</head>
<body>
  <h1>Hello from PreviewDrop 👋</h1>
  <p>This is a live <strong>Node.js / Express</strong> preview, deployed automatically by
     <a href="https://previewdrop.dev">PreviewDrop</a>.</p>
  <p>Running on port <code>${PORT}</code>.</p>
  <p>Connect your own repo at <a href="https://previewdrop.dev">previewdrop.dev</a>.</p>
</body>
</html>`);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Express sample listening on 0.0.0.0:${PORT}`);
});
