#!/bin/bash
set -e

cd aanchal-unified
npm install
npm run build
# Use Railway's PORT env var, fallback to 8080
npx serve dist -l "${PORT:-8080}" -s
