# Vanilla SPA
A simple example of a Single Page Application using Javascript, HTML, and CSS.

Tools used in this example are:
* Webpack
* Sass

# Installation

Requires Node.js 22.15.0 or later.

First install dependencies
```shell
npm install
npm start # to execute in development mode
npm run build # to compile project to production
npm test # to run tests
npm run check:updates # list available dependency updates
npm run upgrade:packages # update package.json and package-lock.json
npm run audit # check dependencies for known vulnerabilities
```

## Security scanning

CodeQL analyzes the JavaScript and TypeScript code on pushes and pull requests to
`main` or `master`, plus a weekly scheduled scan. Results appear in the
repository's **Security > Code scanning** view.