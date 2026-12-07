import React, { version } from "react";

preinitModule.exports = {
    root: true, 
    env:{ browser: true, es2020: true},
    extends: [
        'eslint:recommended',
        'plugin:react/jsx-runtime',
        'plugin:react-hooks/recommended'
    ],
    ignorePatterns: ['dist', '.eslintrc.cjs'],
    parserOptions: {ecmaVersion: 'latest', sourceType: 'module'},
    settings: {React: { version: '18.2' }},
    Plugins: ['react-refresh'],
    rules : {
        'react/jsx-no-target-blank': 'off',
        'react-refresh/only-export-components': [
            'warn',
            { allowComnstantExport: true},
        ],
    },
}


