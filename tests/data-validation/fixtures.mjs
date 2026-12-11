export const bits = (op, n) => ({ [op]: n, unit: 'bits' });
export const use = 'digital-signature';
export const property = 'signature-authenticity';
export const scope = { entity: 'fixture-signature', use, property };
export const source = {
  schema_version: '0.5.0', record_type: 'evidence', id: 'fixture-source',
  publisher: 'Synthetic', title: 'FIXTURE source', url: 'https://fixture.invalid/spec',
  document_id: 'synthetic', document_version: '1', locator: 'Table 1',
  accessed_at: '2026-12-11T00:00:00Z', reviewed_at: '2026-12-11T00:00:00Z',
  review_status: 'reviewed', specification_status: 'final', license_note: 'Synthetic fixture.',
};

export const strength = {
  id: 'fixture-strength', scope, evidence: [source.id], kind: 'strength',
  values: { classical_strength: bits('le', 80) }, valuation: 'source-estimate',
};

export const weak = {
  id: 'fixture-weak', scope: { from: strength.id }, status: 'weak', criteria: ['R16-A'],
  reason: 'The reviewed estimate applies to the stated use and property. {{comparison}}',
};

export const entity = {
  schema_version: '0.5.0', record_type: 'entity', id: scope.entity, kind: 'scheme', name: 'FIXTURE signature',
  identifiers: [], review_status: 'reviewed', review: { reviewer: 'Fixture reviewer', reviewed_at: source.reviewed_at },
  facts: [strength], decisions: [weak],
};

export function docs(...records) {
  return records.map((record) => ({ path: record.id, collection: record.review_status === 'reviewed' ? 'reviewed' : 'candidates', record }));
}
