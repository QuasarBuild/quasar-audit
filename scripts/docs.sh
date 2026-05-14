#!/usr/bin/env bash
set -e

echo "Generating docs..."
npm run docs
echo "Docs generated in docs/api"
