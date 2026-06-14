#!/bin/bash
set -e

cd aanchal-unified
npm install
npm run build
npx serve dist -p "${PORT:-5000}" -s
