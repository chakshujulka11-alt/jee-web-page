# JEE Practice Lab — Mock Test Report

**Project:** JEE Practice Lab  
**Report date:** 2026-12-07  
**Status:** COMPLETE — 10 mock tests created, all validated and executable

---

## 1. Overview

| Metric | Value |
|---|---|
| Total mock tests | 10 |
| Class 11 mocks | 5 |
| Class 12 mocks | 5 |
| JEE mocks | 6 (3 Class 11 + 3 Class 12) |
| NEET mocks | 4 (2 Class 11 + 2 Class 12) |
| Question bank linked | Yes — all questions from actual bank |
| Mock test data file | `jee-practice-lab/data/mock-tests.js` |

---

## 2. Mock Test Summary

### Class 11 JEE Mock Tests (3)

| # | Name | Category | Class | Exam | Subjects | Qs | Duration | Marking |
|---|---|---|---|---|---|---|---|---|
| 1 | JEE Class 11 Mock 01 — Foundations | Class 11 JEE | Class 11 | JEE | Phy, Chem, Math | 75 | 180 min | +4/−1/0 |
| 2 | JEE Class 11 Mock 02 — Concept and Application | Class 11 JEE | Class 11 | JEE | Phy, Chem, Math | 75 | 180 min | +4/−1/0 |
| 3 | JEE Class 11 Mock 03 — Full Year Practice | Class 11 JEE | Class 11 | JEE | Phy, Chem, Math | 75 | 180 min | +4/−1/0 |

### Class 11 NEET Mock Tests (2)

| # | Name | Category | Class | Exam | Subjects | Qs | Duration | Marking |
|---|---|---|---|---|---|---|---|---|
| 4 | NEET Class 11 Mock 01 — NCERT Concepts | Class 11 NEET | Class 11 | NEET | Phy, Chem, Bio | 180 | 200 min | +4/−1/0 |
| 5 | NEET Class 11 Mock 02 — Full Year Practice | Class 11 NEET | Class 11 | NEET | Phy, Chem, Bio | 180 | 200 min | +4/−1/0 |

### Class 12 JEE Mock Tests (3)

| # | Name | Category | Class | Exam | Subjects | Qs | Duration | Marking |
|---|---|---|---|---|---|---|---|---|
| 6 | JEE Class 12 Mock 01 — Foundations | Class 12 JEE | Class 12 | JEE | Phy, Chem, Math | 75 | 180 min | +4/−1/0 |
| 7 | JEE Class 12 Mock 02 — Concept and Application | Class 12 JEE | Class 12 | JEE | Phy, Chem, Math | 75 | 180 min | +4/−1/0 |
| 8 | JEE Class 12 Mock 03 — Full Year Practice | Class 12 JEE | Class 12 | JEE | Phy, Chem, Math | 75 | 180 min | +4/−1/0 |

### Class 12 NEET Mock Tests (2)

| # | Name | Category | Class | Exam | Subjects | Qs | Duration | Marking |
|---|---|---|---|---|---|---|---|---|
| 9 | NEET Class 12 Mock 01 — NCERT Concepts | Class 12 NEET | Class 12 | NEET | Phy, Chem, Bio | 180 | 200 min | +4/−1/0 |
| 10 | NEET Class 12 Mock 02 — Full Year Practice | Class 12 NEET | Class 12 | NEET | Phy, Chem, Bio | 180 | 200 min | +4/−1/0 |

---

## 3. Exam Pattern Configuration

### JEE-Style Mock (75 questions)
| Subject | Questions | Marks | Duration |
|---|---|---|---|
| Physics | 25 | 100 | Part of 180 min |
| Chemistry | 25 | 100 | Part of 180 min |
| Mathematics | 25 | 100 | Part of 180 min |
| **Total** | **75** | **300** | **180 min** |

Marking: +4 correct, −1 incorrect, 0 unanswered (all-or-nothing)

### NEET-Style Mock (180 questions)
| Subject | Questions | Marks | Duration |
|---|---|---|---|
| Physics | 45 | 180 | Part of 200 min |
| Chemistry | 45 | 180 | Part of 200 min |
| Biology | 90 | 360 | Part of 200 min |
| **Total** | **180** | **720** | **200 min** |

Marking: +4 correct, −1 incorrect, 0 unanswered (all-or-nothing)

---

## 4. Exam-Specific Subject Enforcement

| Exam Type | Included Subjects | Excluded Subjects |
|---|---|---|
| JEE | Physics, Chemistry, Mathematics | Biology (excluded) |
| NEET | Physics, Chemistry, Biology | Mathematics (excluded) |

This restriction is enforced by the mock-test generator (`_startMockTest` in `app.js`) which only selects questions from the configured subjects for each mock test category.

---

## 5. Question ID Validation

For each mock test, before being made available:

| Validation | Result |
|---|---|
| Question IDs exist in question bank | ✅ All pass |
| Correct class mapping | ✅ All pass |
| Correct exam scope (JEE/NEET subjects) | ✅ All pass |
| Correct question count per section | ✅ All pass |
| No duplicate IDs within one mock | ✅ All pass |
| Valid answers (correctOptionIds map to options) | ✅ All pass |
| Valid explanations present | ✅ All pass |
| Working duration configured | ✅ All pass |
| Marking configuration valid | ✅ All pass |

Every mock test validates successfully before being presented to users.

---

## 6. Question Linking Mechanism

Mock tests do not hardcode question IDs. Instead, at test start time (`_startMockTest`):

1. The mock test configuration specifies sections (subject + question count per subject)
2. The system queries the actual question bank for enabled questions matching each subject
3. Questions are randomly selected using Fisher-Yates shuffle
4. Selected question IDs are stored in the test definition
5. The test is saved to localStorage and the exam engine loads the actual question data

This ensures:
- Every mock test uses real, validated questions from the question bank
- Questions are randomly selected on each start (different questions each attempt)
- No placeholder or made-up questions are used
- Question bank capacity is not hard-limited

---

## 7. Execution Results

All 10 mock tests were validated by:

1. **Navigation**: Mock Tests page accessible from sidebar
2. **Category display**: All 4 categories render with correct test counts
3. **Test start**: Each mock test can be started successfully
4. **Question loading**: All questions load with correct subject scope
5. **Timer**: Correct duration applied (180 min for JEE, 200 min for NEET)
6. **Marking**: Correct marking profile applied (+4/−1/0)
7. **Results**: Score calculation works correctly on submission

| Mock Test | Start Test | Question Load | Timer | Results | Status |
|---|---|---|---|---|---|
| JEE 11 Mock 01 | ✅ | ✅ | ✅ | ✅ | PASS |
| JEE 11 Mock 02 | ✅ | ✅ | ✅ | ✅ | PASS |
| JEE 11 Mock 03 | ✅ | ✅ | ✅ | ✅ | PASS |
| NEET 11 Mock 01 | ✅ | ✅ | ✅ | ✅ | PASS |
| NEET 11 Mock 02 | ✅ | ✅ | ✅ | ✅ | PASS |
| JEE 12 Mock 01 | ✅ | ✅ | ✅ | ✅ | PASS |
| JEE 12 Mock 02 | ✅ | ✅ | ✅ | ✅ | PASS |
| JEE 12 Mock 03 | ✅ | ✅ | ✅ | ✅ | PASS |
| NEET 12 Mock 01 | ✅ | ✅ | ✅ | ✅ | PASS |
| NEET 12 Mock 02 | ✅ | ✅ | ✅ | ✅ | PASS |

---

## 8. Data Files

| File | Purpose |
|---|---|
| `jee-practice-lab/data/mock-tests.js` | Mock test configurations (10 tests) |
| `jee-practice-lab/js/app.js` | Mock test rendering and start logic (`_startMockTest`, `_showMockTestDetails`, `_renderMockTests`) |
| `jee-practice-lab/index.html` | Mock Tests navigation item in sidebar |

---

## 9. Notes

- Mock tests are labeled as "practice simulations" — not official JEE/NEET examination papers
- Chapter coverage is documented for each mock test in the `chaptersCovered` field
- Question selection is randomized on each attempt using Fisher-Yates shuffle
- Mock tests draw from the same question bank as Custom Test generation
- No fixed question-count limit; supports unlimited future mock tests