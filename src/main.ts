import ReactPDF from '@react-pdf/renderer';
import fs from 'fs';
import path from 'path';
import React from 'react';
import { CV } from './components';
import { paths } from './constants';
import { unwrapError } from './utils';

async function main(): Promise<void> {
  try {
    console.log('Starting CV generation...');

    const fileName = path.join(paths.DIST_DIR, paths.CV_FILE_PATH);
    await generateCVFile(fileName);

    console.log(`CV successfully generated at: ${path.join(paths.DIST_DIR, paths.CV_FILE_PATH)}`);
  } catch (error) {
    console.error('Error generating CV:', unwrapError(error));
    process.exit(1);
  }
}

async function generateCVFile(fileName: string): Promise<void> {
  try {
    ensureDirSync(fileName);

    const element = React.createElement(CV);

    await ReactPDF.render(element, fileName);
  } catch (error) {
    throw new Error(unwrapError(error));
  }
}

function ensureDirSync(fileName: string): void {
  const dirPath = path.dirname(fileName);

  try {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  } catch (error) {
    throw new Error(`Failed to create directory ${dirPath}: ${unwrapError(error)}`);
  }
}

void main();
