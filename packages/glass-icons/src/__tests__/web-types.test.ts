import { resolve } from 'node:path';
import ts from 'typescript';

const pkgRoot = resolve(__dirname, '../..');
const fixturesDir = resolve(__dirname, '__fixtures__');

function checkFixture(file: string): readonly ts.Diagnostic[] {
  const options: ts.CompilerOptions = {
    strict: true,
    target: ts.ScriptTarget.ESNext,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    customConditions: ['tabcn-source'],
    jsx: ts.JsxEmit.ReactJSX,
    lib: ['lib.esnext.d.ts', 'lib.dom.d.ts'],
    types: [],
    skipLibCheck: false,
    noEmit: true,
    pathsBasePath: pkgRoot,
    paths: {
      'react-native-svg': ['./__nonexistent__/react-native-svg'],
      'react-native': ['./__nonexistent__/react-native'],
    },
  };

  const host = ts.createCompilerHost(options);
  const origFileExists = host.fileExists.bind(host);
  const origDirExists = host.directoryExists?.bind(host);
  const isNativeDep = (p: string) => /(?:^|[\\/])react-native(?:-svg)?(?:[\\/]|$)/.test(p);

  host.fileExists = (p) => (isNativeDep(p) ? false : origFileExists(p));
  if (origDirExists) {
    host.directoryExists = (p) => (isNativeDep(p) ? false : origDirExists(p));
  }

  const program = ts.createProgram([resolve(fixturesDir, file)], options, host);
  return ts.getPreEmitDiagnostics(program);
}

describe('web entry type boundary', () => {
  test('./web and ./web/<id> compile with skipLibCheck: false and no react-native-svg', () => {
    const diagnostics = checkFixture('web-entry.ts');
    expect(diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n'))).toEqual(
      [],
    );
  });

  test('control importing the root entry fails with TS2307 for react-native-svg', () => {
    const diagnostics = checkFixture('native-control.ts');
    const messages = diagnostics.map((d) => ({
      code: d.code,
      text: ts.flattenDiagnosticMessageText(d.messageText, '\n'),
    }));
    expect(messages).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          code: 2307,
          text: expect.stringContaining('react-native-svg'),
        }),
      ]),
    );
  });
});
