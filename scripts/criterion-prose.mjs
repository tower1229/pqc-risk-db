// Criterion IDs and current project verdicts belong to typed assessments.
// This guard enforces the authoring vocabulary. The publisher supplies the
// comparison and status from the snapshot, without interpreting source prose.
const criterionReference = /\b(?:R16[ -][ABC]|M[ -]Q[VS][ -]00[12])\b/i;
const projectAssessment = /\b(?:project(?:['’]s)?|current)\s+(?:(?:project|classical|security|strength|weakness|weak-strength)\s+)*(?:methodology|criterion|criteria|verdict|classification|floor|threshold|screen)\b/i;
const projectStatus = /\b(?:quantum-vulnerable|quantum-safe|weak today)\b|\b(?:classified|marked|rated|treated|considered|deemed|is|are|remains?)\s+(?:(?:as|not|classically)\s+)*weak\b/i;
const statedCutoff = /\b\d+[ -]+bits?\b[^.!?]*\b(?:floor|threshold)\b/i;

export function assertCriterionProse(entity) {
  function visit(record, pointer) {
    for (const [key, value] of Object.entries(record)) {
      if (value && typeof value === 'object') {
        if (key !== 'criteria') visit(value, `${pointer}/${key}`);
      } else if (typeof value === 'string' && !['id', 'status'].includes(key)) {
        const text = value.normalize('NFKC').replace(/[\p{Dash_Punctuation}−]/gu, '-');
        const field = `${entity.id}${pointer}/${key}`;
        if (!criterionReference.test(text) && !projectAssessment.test(text) && !projectStatus.test(text)) continue;
        if (statedCutoff.test(text)) throw new Error(`${field}: prose fixes a cutoff outside the current structured assessment`);
        throw new Error(`${field}: current R16-A applicability and project verdicts belong in structured assessments, not author prose`);
      }
    }
  }
  visit(entity, '');
}
