# Typescript-merge

A `merge` function that combines three pre-sorted integer collections into one
array in ascending order, without using any sort function.

```ts
merge(collection_1: readonly number[], collection_2: readonly number[], collection_3: readonly number[]): number[]
```

## Requirements

- Node.js 22 (22.12 or later), 24, or 26 and later
- npm

## Setup

```bash
git clone https://github.com/Parukoko/Typescript-merge.git
cd Typescript-merge
npm install
```

## Run the code

```bash
npm start
```

## Run the unit tests

```bash
npm test
```

To check types:

```bash
npm run typecheck
```

## Project structure

```
src/merge.ts          merge function
src/index.ts          runnable example
tests/merge.test.ts   unit tests
```
