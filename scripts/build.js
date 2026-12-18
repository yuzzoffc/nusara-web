'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const ejs = require('ejs');
const pages = require('../src/data/pages');

const root = path.resolve(__dirname, '..');
const views = path.join(root, 'src', 'views');
const output = path.join(root, 'dist');
const layoutPath = path.join(views, 'layouts', 'main.ejs');
const pageFiles = {
  home: path.join(views, 'pages', 'home.ejs'),
  changelog: path.join(views, 'pages', 'changelog.ejs'),
  help: path.join(views, 'pages', 'help.ejs'),
  privacy: path.join(views, 'pages', 'privacy.ejs'),
  status: path.join(views, 'pages', 'status.ejs'),
  terms: path.join(views, 'pages', 'terms.ejs')
};

async function renderPage(key, destination) {
  const config = pages[key];
  const body = await ejs.renderFile(pageFiles[key], config);
  const html = await ejs.renderFile(layoutPath, { ...config, body });
  const target = path.join(output, destination);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, html, 'utf8');
  process.stdout.write('Built ' + destination + '\n');
}

async function build() {
  await fs.rm(output, { recursive: true, force: true });
  await fs.mkdir(output, { recursive: true });
  await fs.cp(path.join(root, 'public'), output, { recursive: true });
  await renderPage('home', 'index.html');
  for (const key of Object.keys(pageFiles).filter((key) => key !== 'home')) {
    await renderPage(key, 'pages/' + key + '.html');
  }
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
