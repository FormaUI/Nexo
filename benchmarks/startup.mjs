/**
 * Nexo's start-up: what a host's first registry costs in a process of its own, cold, its modules created and registered with every check and from a preparation, each run alternating with the other
 *
 *     node benchmarks/startup.mjs [--runs <count>]
 *
 * --runs sets how many processes run each way, 15 by default. Each process imports Nexo, then times creating the billing app's module and a registry of it; the median of each way, and its change, are reported.
 */

import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { nexo } from '../src/nexo.js';
import { createBillingContents } from './billing/nexo.mjs';

const { values: options } = parseArgs({ options: { runs: { type: 'string', default: '15' } } });
const runs = Number(options.runs);

if (!Number.isInteger(runs) || runs < 1) {
    console.error(`--runs takes a whole number of processes above 0, and '${options.runs}' is none`);
    process.exit(1);
}

const root = dirname(fileURLToPath(import.meta.url));
const nexoUrl = pathToFileURL(resolve(root, '../src/nexo.js')).href;
const billingUrl = pathToFileURL(resolve(root, 'billing/nexo.mjs')).href;
const prepared = JSON.stringify(nexo.prepare([{ name: 'Billing', contents: createBillingContents(nexo) }]));

/** The script a process runs: Nexo imported, then the module and its registry made, the time that takes printed. */
const scriptOf = isPrepared => `
const { nexo } = await import(${JSON.stringify(nexoUrl)});
const { createBillingModule } = await import(${JSON.stringify(billingUrl)});
const options = ${isPrepared ? `{ prepared: ${prepared} }` : 'undefined'};
const start = performance.now();
nexo.createRegistry([createBillingModule(nexo, options)], options);
console.log(performance.now() - start);`;

const timesOf = { checked: [], prepared: [] };

for (let run = 0; run < runs; run++) {
    // Each way runs first in every other round, so neither always meets the disk's cache warmer.
    const order = run % 2 === 0 ? ['checked', 'prepared'] : ['prepared', 'checked'];

    for (const way of order) {
        timesOf[way].push(Number(execFileSync(process.execPath, ['--input-type=module', '-e', scriptOf(way === 'prepared')], { encoding: 'utf8' }).trim()));
    }
}

const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
const [checked, preparedMedian] = [median(timesOf.checked), median(timesOf.prepared)];

console.log(`A first registry of the billing module, cold, the median of ${runs} processes each way:`);
console.log(`  every check:      ${checked.toFixed(2)} ms`);
console.log(`  from preparation: ${preparedMedian.toFixed(2)} ms (${((preparedMedian - checked) / checked * 100).toFixed(0)}%)`);
