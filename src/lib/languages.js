// The code languages highlighted in the preview. Kept to the common ones so the page stays light.
import bash from 'highlight.js/lib/languages/bash';
import c from 'highlight.js/lib/languages/c';
import cpp from 'highlight.js/lib/languages/cpp';
import csharp from 'highlight.js/lib/languages/csharp';
import css from 'highlight.js/lib/languages/css';
import diff from 'highlight.js/lib/languages/diff';
import dockerfile from 'highlight.js/lib/languages/dockerfile';
import go from 'highlight.js/lib/languages/go';
import ini from 'highlight.js/lib/languages/ini';
import java from 'highlight.js/lib/languages/java';
import javascript from 'highlight.js/lib/languages/javascript';
import json from 'highlight.js/lib/languages/json';
import kotlin from 'highlight.js/lib/languages/kotlin';
import markdown from 'highlight.js/lib/languages/markdown';
import php from 'highlight.js/lib/languages/php';
import powershell from 'highlight.js/lib/languages/powershell';
import python from 'highlight.js/lib/languages/python';
import ruby from 'highlight.js/lib/languages/ruby';
import rust from 'highlight.js/lib/languages/rust';
import sql from 'highlight.js/lib/languages/sql';
import swift from 'highlight.js/lib/languages/swift';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';
import yaml from 'highlight.js/lib/languages/yaml';

export const LANGUAGES = [
  ['bash', bash, ['sh', 'shell', 'zsh', 'console']], ['c', c, ['h']], ['cpp', cpp, ['c++', 'hpp', 'cc']],
  ['csharp', csharp, ['cs', 'c#']], ['css', css], ['diff', diff, ['patch']], ['dockerfile', dockerfile, ['docker']],
  ['go', go, ['golang']], ['ini', ini, ['toml']], ['java', java], ['javascript', javascript, ['js', 'jsx', 'mjs', 'cjs']],
  ['json', json, ['jsonc']], ['kotlin', kotlin, ['kt']], ['markdown', markdown, ['md']], ['php', php],
  ['powershell', powershell, ['ps1', 'pwsh']], ['python', python, ['py']], ['ruby', ruby, ['rb']], ['rust', rust, ['rs']],
  ['sql', sql], ['swift', swift], ['typescript', typescript, ['ts', 'tsx']], ['xml', xml, ['html', 'svg', 'vue']],
  ['yaml', yaml, ['yml']],
];
