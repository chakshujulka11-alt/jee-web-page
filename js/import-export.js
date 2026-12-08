/**
 * JEE Practice Lab — Import/Export
 * JSON import/export with validation, preview, and conflict resolution
 */

const ImportExport = {
  // Current import state for preview
  importPreview: null,

  // Export full backup
  async exportFullBackup() {
    const data = await Database.exportAllData();
    const envelope = {
      schemaVersion: 1,
      kind: 'full-backup',
      exportedAt: Schema.nowISO(),
      data
    };
    return envelope;
  },

  // Export question bank only
  async exportQuestionBank() {
    const questions = await Database.getAllQuestions();
    const envelope = {
      schemaVersion: 1,
      kind: 'question-bank',
      exportedAt: Schema.nowISO(),
      questions
    };
    return envelope;
  },

  // Export question set
  async exportQuestionSet(setId) {
    const set = await Database.getSet(setId);
    if (!set) throw new Error('Set not found');

    const envelope = {
      schemaVersion: 1,
      kind: 'question-set',
      exportedAt: Schema.nowISO(),
      ...set
    };
    return envelope;
  },

  // Download JSON file
  downloadJSON(data, filename) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  // Read file as JSON
  readFileAsJSON(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const json = JSON.parse(e.target.result);
          resolve(json);
        } catch (err) {
          reject(new Error('Invalid JSON file'));
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  },

  // Preview question bank import
  async previewQuestionBankImport(file) {
    const data = await this.readFileAsJSON(file);
    const validation = Validators.validateEnvelope(data, 'question-bank');

    if (!validation.valid) {
      return { valid: false, errors: validation.errors, preview: null };
    }

    // Validate questions
    const questionValidation = Validators.validateQuestionBank(data.questions);

    // Check for conflicts with existing questions
    const existingQuestions = await Database.getAllQuestions();
    const existingIds = new Map(existingQuestions.map(q => [q.id, q]));

    const conflicts = [];
    const duplicates = [];

    for (const q of questionValidation.valid) {
      if (existingIds.has(q.id)) {
        const existing = existingIds.get(q.id);
        const sameContent = JSON.stringify(existing) === JSON.stringify(q);
        if (sameContent) {
          duplicates.push(q.id);
        } else {
          conflicts.push({ id: q.id, existing, incoming: q });
        }
      }
    }

    this.importPreview = {
      type: 'question-bank',
      fileName: file.name,
      totalRecords: data.questions.length,
      validRecords: questionValidation.valid.length,
      invalidRecords: questionValidation.invalid.length,
      duplicates: duplicates.length,
      conflicts: conflicts.length,
      conflictDetails: conflicts,
      invalidDetails: questionValidation.invalid,
      contentDuplicates: questionValidation.contentDuplicates.length
    };

    return { valid: true, preview: this.importPreview };
  },

  // Preview question set import
  async previewQuestionSetImport(file) {
    const data = await this.readFileAsJSON(file);
    const validation = Validators.validateEnvelope(data, 'question-set');

    if (!validation.valid) {
      return { valid: false, errors: validation.errors, preview: null };
    }

    // Check referenced questions exist
    const existingQuestions = await Database.getAllQuestions();
    const existingIds = new Set(existingQuestions.map(q => q.id));

    const missingIds = data.questionIds.filter(id => !existingIds.has(id));

    this.importPreview = {
      type: 'question-set',
      fileName: file.name,
      setId: data.id,
      setName: data.name,
      totalQuestions: data.questionIds.length,
      missingQuestions: missingIds.length,
      missingIds: missingIds.slice(0, 20), // Limit preview
      subject: data.subject,
      examMode: data.examMode
    };

    return { valid: true, preview: this.importPreview };
  },

  // Preview full backup import
  async previewFullBackupImport(file) {
    const data = await this.readFileAsJSON(file);
    const validation = Validators.validateEnvelope(data, 'full-backup');

    if (!validation.valid) {
      return { valid: false, errors: validation.errors, preview: null };
    }

    const d = data.data;
    this.importPreview = {
      type: 'full-backup',
      fileName: file.name,
      questions: d.questions?.length || 0,
      sets: d.sets?.length || 0,
      tests: d.tests?.length || 0,
      attempts: d.attempts?.length || 0,
      history: d.questionHistory?.length || 0,
      revision: d.revisionQueue?.length || 0,
      settings: Object.keys(d.settings || {}).length,
      exportedAt: data.exportedAt
    };

    return { valid: true, preview: this.importPreview };
  },

  // Execute question bank import
  async executeQuestionBankImport(options = {}) {
    if (!this.importPreview || this.importPreview.type !== 'question-bank') {
      throw new Error('No valid import preview');
    }

    const { conflictResolution = 'skip' } = options; // 'skip', 'replace', 'keep_both'
    const data = await this.readFileAsJSON(await this._getPreviewFile());

    const questions = data.questions;
    const existingQuestions = await Database.getAllQuestions();
    const existingIds = new Map(existingQuestions.map(q => [q.id, q]));

    let added = 0, skipped = 0, replaced = 0, rejected = 0;
    const errors = [];

    // Re-validate
    const validation = Validators.validateQuestionBank(questions);

    for (const q of validation.valid) {
      const existing = existingIds.get(q.id);

      if (existing) {
        const sameContent = JSON.stringify(existing) === JSON.stringify(q);
        if (sameContent) {
          skipped++;
          continue;
        }

        // Conflict - different content
        if (conflictResolution === 'skip') {
          skipped++;
        } else if (conflictResolution === 'replace') {
          await Database.putQuestion(q);
          replaced++;
        } else if (conflictResolution === 'keep_both') {
          // Generate new ID
          const newId = this._generateUniqueId(q.id, existingIds);
          const newQuestion = { ...q, id: newId };
          await Database.putQuestion(newQuestion);
          added++;
        }
      } else {
        await Database.putQuestion(q);
        added++;
      }
    }

    rejected = validation.invalid.length + validation.duplicates.length;

    return {
      added,
      skipped,
      replaced,
      rejected,
      total: questions.length,
      errors
    };
  },

  // Execute question set import
  async executeQuestionSetImport(options = {}) {
    if (!this.importPreview || this.importPreview.type !== 'question-set') {
      throw new Error('No valid import preview');
    }

    const data = await this.readFileAsJSON(await this._getPreviewFile());
    const validation = Validators.validateSetImport(data, new Set((await Database.getAllQuestions()).map(q => q.id)));

    if (!validation.valid) {
      throw new Error(validation.errors.join(', '));
    }

    // Check if set ID already exists
    const existingSet = await Database.getSet(data.id);
    if (existingSet && options.conflictResolution !== 'replace') {
      throw new Error(`Set with ID "${data.id}" already exists`);
    }

    await Database.putSet(data);

    return {
      imported: true,
      setId: data.id,
      questionCount: data.questionIds.length,
      missingQuestions: validation.missingIds.length
    };
  },

  // Execute full backup import
  async executeFullBackupImport(options = {}) {
    if (!this.importPreview || this.importPreview.type !== 'full-backup') {
      throw new Error('No valid import preview');
    }

    const { mode = 'merge' } = options; // 'merge' or 'replace'
    const data = await this.readFileAsJSON(await this._getPreviewFile());

    await Database.importData(data.data, { mode, clearFirst: mode === 'replace' });

    return { imported: true };
  },

  // Helper to get file from preview (we need to store it)
  _previewFile: null,

  setPreviewFile(file) {
    this._previewFile = file;
  },

  async _getPreviewFile() {
    return this._previewFile;
  },

  // Generate unique ID for keep_both conflict resolution
  _generateUniqueId(baseId, existingIds) {
    let counter = 1;
    let newId = `${baseId}-${counter}`;
    while (existingIds.has(newId)) {
      counter++;
      newId = `${baseId}-${counter}`;
    }
    return newId;
  },

  // Export validation report for rejected records
  exportValidationReport(invalidRecords, filename = 'validation-report.json') {
    const report = {
      schemaVersion: 1,
      kind: 'validation-report',
      generatedAt: Schema.nowISO(),
      totalRejected: invalidRecords.length,
      records: invalidRecords
    };
    this.downloadJSON(report, filename);
  },

  // Download schema example
  downloadSchemaExample() {
    const example = {
      schemaVersion: 1,
      kind: 'question-bank',
      exportedAt: Schema.nowISO(),
      questions: [
        {
          id: 'PHY-FLU-2024-001',
          subject: 'Physics',
          chapter: 'Mechanical Properties of Fluids',
          topic: 'Pressure',
          examTags: ['JEE Main'],
          source: {
            exam: 'JEE Main',
            year: 2024,
            session: 'Session 1',
            questionNumber: 'Q12',
            sourceLabel: 'User-provided PYQ PDF'
          },
          type: 'single_correct',
          difficulty: 'Easy',
          questionText: 'A force of 100 N acts normally on an area of 2 m². Calculate the pressure.',
          questionImage: null,
          options: [
            { id: 'A', text: '25 Pa', image: null },
            { id: 'B', text: '50 Pa', image: null },
            { id: 'C', text: '100 Pa', image: null },
            { id: 'D', text: '200 Pa', image: null }
          ],
          correctOptionIds: ['B'],
          numericalAnswer: null,
          solutionText: 'Pressure = Force / Area = 100 / 2 = 50 Pa.',
          solutionImage: null,
          marks: {
            correct: 4,
            incorrect: -1,
            unanswered: 0,
            scoringRule: 'all_or_nothing'
          },
          tags: ['formula', 'basic-application'],
          enabled: true
        },
        {
          id: 'CHEM-ORG-2023-001',
          subject: 'Chemistry',
          chapter: 'Organic Chemistry',
          topic: 'Hydrocarbons',
          examTags: ['NEET'],
          source: {
            exam: 'NEET',
            year: 2023,
            session: 'Phase 1',
            questionNumber: 'Q45',
            sourceLabel: 'User-provided PYQ PDF'
          },
          type: 'multiple_correct',
          difficulty: 'Medium',
          questionText: 'Which of the following are saturated hydrocarbons?',
          questionImage: null,
          options: [
            { id: 'A', text: 'Methane', image: null },
            { id: 'B', text: 'Ethene', image: null },
            { id: 'C', text: 'Propane', image: null },
            { id: 'D', text: 'Ethyne', image: null }
          ],
          correctOptionIds: ['A', 'C'],
          numericalAnswer: null,
          solutionText: 'Methane (CH₄) and Propane (C₃H₈) are saturated hydrocarbons (alkanes). Ethene (C₂H₄) and Ethyne (C₂H₂) are unsaturated.',
          solutionImage: null,
          marks: {
            correct: 4,
            incorrect: -1,
            unanswered: 0,
            scoringRule: 'all_or_nothing'
          },
          tags: ['classification', 'hydrocarbons'],
          enabled: true
        },
        {
          id: 'MATH-CAL-2024-001',
          subject: 'Mathematics',
          chapter: 'Calculus',
          topic: 'Limits',
          examTags: ['JEE Advanced'],
          source: {
            exam: 'JEE Advanced',
            year: 2024,
            session: 'Paper 1',
            questionNumber: 'Q8',
            sourceLabel: 'User-provided PYQ PDF'
          },
          type: 'numerical',
          difficulty: 'Hard',
          questionText: 'Find the value of lim_{x→0} (sin(3x) - 3x) / x³.',
          questionImage: null,
          options: null,
          correctOptionIds: null,
          numericalAnswer: {
            value: -4.5,
            tolerance: 0.01,
            acceptedMin: null,
            acceptedMax: null,
            unit: ''
          },
          solutionText: 'Using L\'Hôpital\'s rule or Taylor expansion: sin(3x) = 3x - (27x³)/6 + O(x⁵). So (sin(3x) - 3x)/x³ = -27/6 = -4.5.',
          solutionImage: null,
          marks: {
            correct: 4,
            incorrect: 0,
            unanswered: 0,
            scoringRule: 'all_or_nothing'
          },
          tags: ['limits', 'taylor-series', 'lhopital'],
          enabled: true
        }
      ]
    };
    this.downloadJSON(example, 'question-bank.example.json');
  },

  // Download set schema example
  downloadSetExample() {
    const example = {
      schemaVersion: 1,
      kind: 'question-set',
      id: 'SET-PHY-FLUIDS-001',
      name: 'Fluids — Mixed PYQs',
      description: 'A mixed practice set for Mechanical Properties of Fluids.',
      subject: 'Physics',
      examMode: 'Custom',
      questionIds: ['PHY-FLU-2024-001', 'PHY-FLU-2024-002'],
      defaultConfig: {
        durationMinutes: 30,
        difficulty: 'Mixed',
        shuffleQuestions: true
      }
    };
    this.downloadJSON(example, 'question-set.example.json');
  }
};

window.ImportExport = ImportExport;// cache-bust v5: 1796642800153770000
