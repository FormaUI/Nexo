/**
 * Nexo's start-up: what a host's first registry and first script cost in a process of its own, cold, with every check and from a preparation, each run alternating with the other
 *
 *     node benchmarks/startup.mjs [--runs <count>]
 *
 * --runs sets how many processes run each way, 15 by default. Each process imports Nexo, then times creating the billing app's module and a registry of it, and then reading and resolving the account summary; the
 * median of each way, and its change, are reported.
 */

import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { nexo } from '../src/nexo.js';
import { ACCOUNT_SUMMARY, createBillingContents } from './billing/nexo.mjs';

const { values: options } = parseArgs({ options: { runs: { type: 'string', default: '15' } } });
const runs = Number(options.runs);

if (!Number.isInteger(runs) || runs < 1) {
    console.error(`--runs takes a whole number of processes above 0, and '${options.runs}' is none`);
    process.exit(1);
}

const root = dirname(fileURLToPath(import.meta.url));
const nexoUrl = pathToFileURL(resolve(root, '../src/nexo.js')).href;
const billingUrl = pathToFileURL(resolve(root, 'billing/nexo.mjs')).href;

// The account summary is prepared for any customer, its binding declared a customer and given no value.
const scripts = [{ script: ACCOUNT_SUMMARY, types: { customer: 'Billing.Customer' } }];
const prepared = JSON.stringify(nexo.prepare([{ name: 'Billing', contents: createBillingContents(nexo) }], { scripts }));

/** The script a process runs: Nexo imported, then the module and its registry made, and the account summary read and resolved, the time each takes printed. */
const scriptOf = isPrepared => `
const { nexo } = await import(${JSON.stringify(nexoUrl)});
const { ACCOUNT_SUMMARY, createBillingModule } = await import(${JSON.stringify(billingUrl)});
const options = ${isPrepared ? `{ prepared: ${prepared} }` : 'undefined'};
const start = performance.now();
const registry = nexo.createRegistry([createBillingModule(nexo, options)], options);
const registered = performance.now();
const customer = { name: 'Ada', creditLimit: 1000, invoices: [{ number: 'A-1', amount: 120, paid: false, dueDate: '2026-10-01' }] };
registry.resolve(ACCOUNT_SUMMARY, registry.createBindings({ customer }, { types: { customer: 'Billing.Customer' } }));
console.log(JSON.stringify([registered - start, performance.now() - registered]));`;

const timesOf = { checked: { registry: [], script: [] }, prepared: { registry: [], script: [] } };

for (let run = 0; run < runs; run++) {
    // Each way runs first in every other round, so neither always meets the disk's cache warmer.
    const order = run % 2 === 0 ? ['checked', 'prepared'] : ['prepared', 'checked'];

    for (const way of order) {
        const [registry, script] = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', scriptOf(way === 'prepared')], { encoding: 'utf8' }).trim());

        timesOf[way].registry.push(registry);
        timesOf[way].script.push(script);
    }
}

const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
const report = (label, part) => {
    const [checked, fromPreparation] = [median(timesOf.checked[part]), median(timesOf.prepared[part])];

    console.log(`${label}, cold, the median of ${runs} processes each way:`);
    console.log(`  every check:      ${checked.toFixed(2)} ms`);
    console.log(`  from preparation: ${fromPreparation.toFixed(2)} ms (${((fromPreparation - checked) / checked * 100).toFixed(0)}%)`);
};

report('A first registry of the billing module', 'registry');
report('Then the account summary read and resolved', 'script');
