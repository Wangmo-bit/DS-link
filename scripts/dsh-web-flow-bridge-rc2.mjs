// Generate an exact-version candidate for the 0.3.0-rc.2 native ChatFlow bridge.
// Source-only maintenance tool: never writes an installed DSH tree or starts anything.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFile, realpath, writeFile } from 'node:fs/promises';
import { dirname, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const HOST_SHA256 = 'e5d7810390247698b94119560f46708b095d2c3901925c7118b583634f322e7a';
export const HOST_VERSION = '0.3.0-rc.2';
function assertModuleSyntax(source) {
  try {
    execFileSync(process.execPath, ['--input-type=module', '--check'], { input: source, stdio: ['pipe', 'pipe', 'pipe'] });
  } catch (error) {
    const detail = String(error.stderr ?? error.message).trim().slice(0, 500);
    throw new Error(`Generated bridge candidate failed module syntax check: ${detail}`);
  }
}
function replaceOnce(text, before, after) {
  const at = text.indexOf(before);
  if (at < 0 || text.indexOf(before, at + before.length) >= 0) throw new Error(`Host anchor missing or ambiguous: ${before.slice(0, 100)}`);
  return text.slice(0, at) + after + text.slice(at + before.length);
}

/**
 * Add one optional adapter seam to the exact published 0.3.0-rc.2 chat bundle.
 * Without an adapter the original ChatFlow remains the fallback.
 * @param {string} source
 * @returns {string}
 */
export function patchHostFlowRc2(source) {
  if (createHash('sha256').update(source).digest('hex') !== HOST_SHA256) {
    throw new Error(`Unsupported Web Chat artifact: expected exact DSH ${HOST_VERSION} baseline`);
  }
  let out = replaceOnce(
    source,
    'const ChatFlow=(0,react.memo)(function ChatFlow({',
    'const NativeChatFlow=(0,react.memo)(function NativeChatFlow({ slSuppressRunning=false,',
  );
  out = replaceOnce(out, 'key:group.key', 'key:group.key,slFlowTurn:this.turn');
  out = replaceOnce(out, '...running||holding?[', '...!slSuppressRunning&&(running||holding)?[');
  out = replaceOnce(
    out,
    'children:{"conversation.chat.node":{kind:`keyed`,scope:`session`,inject:CHAT_NODE_INJECT}}',
    'children:{"conversation.chat.node":{kind:`keyed`,scope:`session`,inject:CHAT_NODE_INJECT},"conversation.chat.flow.adapter":{kind:`single`,scope:`session`}}',
  );
  const wrapper = `const ChatFlowWrapper=(0,react.memo)(function ChatFlowWrapper(props){return props.renderSlot(\`conversation.chat.flow.adapter\`,{...props,NativeFlow:NativeChatFlow},{fallback:(0,react.createElement)(NativeChatFlow,props)})});`;
  out = replaceOnce(out, 'ChatFlow));ctx.slots.inject(`conversation.view`', 'ChatFlowWrapper));ctx.slots.inject(`conversation.view`');
  out = replaceOnce(out, 'function apply(ctx){', wrapper + 'function apply(ctx){');
  out = replaceOnce(
    out,
    'ctx.slots.inject(`conversation.chat.flow`,()=>ctx.slots.register({name:`conversation.chat.flow`',
    'ctx.slots.inject(`conversation.chat.flow.adapter`,()=>ctx.slots.register({name:`conversation.chat.flow.adapter`,priority:100},props=>(0,react.createElement)(props.NativeFlow,props)));ctx.slots.inject(`conversation.chat.flow`,()=>ctx.slots.register({name:`conversation.chat.flow`',
  );
  const oldRows = '(elements.column.querySelector(`:scope > [data-slot="conversation.chat.flow"]`)??elements.column).children';
  if (out.split(oldRows).length !== 4) throw new Error('Host row-root anchors missing or ambiguous');
  out = out.replaceAll(oldRows, 'slFlowRows(elements.column).children');
  out = replaceOnce(
    out,
    'var ChatViewport=class',
    'function slFlowRows(column){return column.querySelector(`:scope > [data-slot="conversation.chat.flow"] > [data-slot="conversation.chat.flow.adapter"]`)??column.querySelector(`:scope > [data-slot="conversation.chat.flow"]`)??column;}var ChatViewport=class',
  );
  // 0.3.0 ships chat styles as module stylesheets instead of inline <style>
  // tags. The column rules address rows as direct children of the flow
  // outlet; with the adapter outlet in between they no longer match, so the
  // same selectors are taught the adapter outlet. The official rule text is
  // otherwise byte-identical and keeps winning by source order.
  // The CSS text lives inside a JS template literal, so a backslash-escaped
  // double quote is emitted for the stylesheet.
  const flowOutlet = '[data-slot="conversation.chat.flow"]';
  const adapterOutlet = '[data-slot="conversation.chat.flow.adapter"]';
  if (out.split(`:is(.EvIC1a_column,${flowOutlet})>`).length !== 12) throw new Error('Host flow outlet selectors missing or ambiguous');
  out = out.replaceAll(`:is(.EvIC1a_column,${flowOutlet})>`, `:is(.EvIC1a_column,${flowOutlet},${adapterOutlet})>`);
  // "older history" control directly precedes the flow outlet: its first
  // visible row keeps the column gap when the adapter outlet sits between.
  out = replaceOnce(
    out,
    `.EvIC1a_column>.EvIC1a_older+${flowOutlet}>`,
    `.EvIC1a_column>.EvIC1a_older+${adapterOutlet}>:first-child,.EvIC1a_column>.EvIC1a_older+${flowOutlet}>`,
  );
  out = out.replaceAll(`.EvIC1a_column[data-chat-motion]>${flowOutlet}>:not([data-chat-motion])`, `.EvIC1a_column[data-chat-motion]>${flowOutlet}>:not([data-chat-motion]),.EvIC1a_column[data-chat-motion]>${adapterOutlet}>:not([data-chat-motion])`);
  out = out.replaceAll(`.EvIC1a_column[data-input-fold]>${flowOutlet}>:not([data-chat-motion])`, `.EvIC1a_column[data-input-fold]>${flowOutlet}>:not([data-chat-motion]),.EvIC1a_column[data-input-fold]>${adapterOutlet}>:not([data-chat-motion])`);
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [input, output] = process.argv.slice(2);
  if (!input || !output) throw new Error('Usage: node scripts/dsh-web-flow-bridge-rc2.mjs <read-only-host-client.js> <new-candidate.js>');
  const destination = resolve(output);
  const artifacts = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'artifacts');
  if ((!destination.startsWith(`${artifacts}${sep}`) && !destination.startsWith(`/dev/shm${sep}`)) || destination === resolve(input)) throw new Error('Output must be a new file in this project’s artifacts or /dev/shm');
  if (await realpath(dirname(destination)) !== dirname(destination)) throw new Error('Refusing a symlinked output directory');
  const patched = patchHostFlowRc2(await readFile(resolve(input), 'utf8'));
  assertModuleSyntax(patched);
  await writeFile(destination, patched, { flag: 'wx', mode: 0o600 });
  console.log(`Created version-checked 0.3.0-rc.2 Web Chat flow candidate: ${destination}`);
}
