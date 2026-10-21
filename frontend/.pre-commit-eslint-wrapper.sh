#!/bin/bash
# Runs ESLint on the staged TypeScript files and shows the result, but never
# fails the commit (the pre-push hook blocks on lint errors instead).
#
# ESLint's TypeScript support does not run on TypeScript 7 yet, so it is loaded
# with the TypeScript 6 copy, the same way as the `lint` script in package.json.

FILES=$(echo "$CHANGED_FILES" | grep -E '^src/.*\.(ts|tsx)$' || true)

if [ -z "$FILES" ]; then
    echo "No TypeScript files to lint"
    exit 0
fi

# shellcheck disable=SC2086
NODE_OPTIONS="--require ./scripts/use-ts6.cjs" bunx eslint --report-unused-disable-directives $FILES >&2
STATUS=$?

if [ $STATUS -ne 0 ]; then
    echo "ESLint reported problems (exit $STATUS). They will block the push." >&2
fi

exit 0
