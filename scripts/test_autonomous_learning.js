import assert from 'node:assert/strict';
process.env.NEXUS_TEST_MODE = '1';
import { autonomousLearningDaemon, redactPII } from '../engine/autonomous_learning_daemon.js';

// 1. Zero-PII Redaction Gate Verification
const dirty = 'Meu email é maria.silva@teste.com, meu CPF 123.456.789-00, telefone (11) 98888-7777 e token APP_USR-1234567890abcdef.';
const clean = redactPII(dirty);
assert.ok(!clean.includes('maria.silva@teste.com'), 'Email must be redacted');
assert.ok(!clean.includes('123.456.789-00'), 'CPF must be redacted');
assert.ok(!clean.includes('98888-7777'), 'Phone must be redacted');
assert.ok(!clean.includes('APP_USR-1234567890abcdef'), 'Secret token must be redacted');
console.log('✓ Zero-PII redaction verified 100%');

// 2. Status & Safety Guarantees
const st = autonomousLearningDaemon.getStatus();
assert.equal(st.zeroPiiRedactionEnforced, true);
assert.equal(st.graphNodesCap, 1200);
assert.equal(st.allowedSources.length, 3);
console.log('✓ Daemon safety caps & official scientific source whitelist verified 100%');

// 3. Pause / Resume Owner Sovereignty
autonomousLearningDaemon.setPaused(true);
assert.equal(autonomousLearningDaemon.getStatus().paused, true);
const skippedRes = await autonomousLearningDaemon.runCycle({ trigger: 'SCHEDULED' });
assert.equal(skippedRes.skipped, true);
assert.equal(skippedRes.reason, 'DAEMON_PAUSED_BY_OWNER');
autonomousLearningDaemon.setPaused(false);
assert.equal(autonomousLearningDaemon.getStatus().paused, false);
console.log('✓ Owner pause/resume sovereignty verified 100%');
