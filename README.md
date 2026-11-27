# content-mapper: `components` of a `<script src>` file is typed as `{}`

Minimal reproduction for https://github.com/vuejs/language-tools/issues/6385.

```sh
npm install
npx tsc -p tsconfig.json --runExternalCode --noEmit
```

Versions: `@vue/content-mapper` 4.0.0-alpha.3, `typescript` 7.1.0-beta, `vue` 3.5.46, Node 22.

## Actual

```
src/OptionsExternal.vue(5,6): error TS2339: Property 'Child' does not exist on type '{}'.
src/OptionsExternal.vue(6,8): error TS2339: Property 'missing' does not exist on type 'CreateComponentPublicInstanceWithMixins<...>'.
src/SetupControl.vue(8,11): error TS2322: Type 'boolean' is not assignable to type 'string'.
```

## Expected

No error on `<Child>` in `OptionsExternal.vue`: it is registered in the `components` option of `OptionsExternal.ts`. Ideally `:label="open"` there reports the same `TS2322` as `SetupControl.vue`.

`missing` is a deliberate error that shows the rest of the `src` file (`data`, `methods`) is read.
