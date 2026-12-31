'use strict';

const fs = require('fs');
const path = require('path');
const coffee = require('coffee-script');

const root = path.resolve(__dirname, '..');
const appDir = path.join(root, 'app');
const distDir = path.join(root, 'dist');

function copyTree(source, destination) {
  fs.rmSync(destination, { recursive: true, force: true });
  fs.cpSync(source, destination, { recursive: true });
}

function copyFile(source, destination) {
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

copyTree(appDir, distDir);

const scriptsDir = path.join(distDir, 'scripts');
for (const file of fs.readdirSync(scriptsDir)) {
  if (!file.endsWith('.coffee')) continue;

  const source = path.join(scriptsDir, file);
  const target = path.join(scriptsDir, file.replace(/\.coffee$/, '.js'));
  fs.writeFileSync(target, coffee.compile(fs.readFileSync(source, 'utf8'), {
    bare: false,
    filename: source
  }));
  fs.unlinkSync(source);
}

const vendorDir = path.join(distDir, 'vendor');
copyFile(path.join(root, 'node_modules/angular-flash/angular-flash.js'), path.join(vendorDir, 'angular-flash.js'));
copyFile(path.join(root, 'node_modules/angularjs-geolocation/dist/angularjs-geolocation.min.js'), path.join(vendorDir, 'angularjs-geolocation.min.js'));
copyFile(path.join(root, 'node_modules/leaflet-maskcanvas/dist/L.GridLayer.MaskCanvas.js'), path.join(vendorDir, 'L.GridLayer.MaskCanvas.js'));
copyFile(path.join(root, 'node_modules/leaflet-heatmap/leaflet-heatmap.js'), path.join(vendorDir, 'leaflet-heatmap.js'));

const heatmapPackage = path.join(root, 'node_modules/leaflet-heatmap/node_modules/heatmap.js');
if (fs.existsSync(heatmapPackage)) {
  copyFile(path.join(heatmapPackage, 'build/heatmap.js'), path.join(vendorDir, 'heatmap.js'));
} else {
  const topLevelHeatmap = path.join(root, 'node_modules/heatmap.js/build/heatmap.js');
  if (fs.existsSync(topLevelHeatmap)) {
    copyFile(topLevelHeatmap, path.join(vendorDir, 'heatmap.js'));
  }
}
