#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const folders = ['assets', 'routes', 'middleware', 'controllers', 'utils', 'db'];
const projectName = process.argv[2] || '.';
const projectPath = path.resolve(process.cwd(), projectName);

if (!fs.existsSync(projectPath)) {
  fs.mkdirSync(projectPath);
}

folders.forEach(folder => {
  const folderPath = path.join(projectPath, folder);
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
  }
});

const appJsContent = `const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(port, () => {
    console.log(\`Example app listening at http://localhost:\${port}\`);
});
`;

fs.writeFileSync(path.join(projectPath, 'app.js'), appJsContent);

// Initialize npm project and install express
exec(`npm init -y`, { cwd: projectPath }, (err, stdout, stderr) => {
  if (err) {
    console.error('npm init failed:', err);
    return;
  }
  console.log(stdout);

  exec(`npm install express`, { cwd: projectPath }, (err2, stdout2, stderr2) => {
    if (err2) {
      console.error('npm install express failed:', err2);
      return;
    }
    console.log(stdout2);
    console.log(`Project ${projectName} created successfully with Express installed.`);
  });
});
