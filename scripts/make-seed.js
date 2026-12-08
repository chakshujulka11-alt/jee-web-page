#!/usr/bin/env node
/* Regenerate data/question-bank.seed.js from data/examples/question-bank.import.json.
   Produces an IIFE that exposes window.__JEE_QUESTION_BANK__. */
const fs = require('fs');
const path = require('path');

const src = JSON.parse(fs.readFileSync('data/examples/question-bank.import.json', 'utf8'));
const questions = src.questions;

const lines = [];
lines.push('(function() {');
lines.push('  // Imported question bank data (' + questions.length + ' questions)');
lines.push('  // This data was extracted and parsed from the source PDFs.');
lines.push('  const QUESTION_BANK_DATA = ' + JSON.stringify(questions, null, 2) + ';');
lines.push('');
lines.push('  // Expose globally for DataSeed');
lines.push('  if (typeof window !== \'undefined\') {');
lines.push('    window.__JEE_QUESTION_BANK__ = QUESTION_BANK_DATA;');
lines.push('  }');
lines.push('})();');

fs.writeFileSync('data/question-bank.seed.js', lines.join('\n') + '\n');
console.log('Wrote data/question-bank.seed.js with', questions.length, 'questions');
