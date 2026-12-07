// Deliberately synthetic software fixtures. They assert no cryptographic facts.
export function review() {
  return {
    collected_by: 'FIXTURE collector', reviewed_by: 'FIXTURE reviewer',
    independence: 'independent', scope: 'Synthetic contract exercise only',
    notes: 'No real source was reviewed; never publish this fixture.',
  };
}

export function evidence() {
  return {
    schema_version: '0.1.0', record_type: 'evidence', id: 'fixture-evidence',
    publisher: 'FIXTURE publisher', title: 'FIXTURE source',
    url: 'https://example.invalid/fixture', document_id: 'FIXTURE-1',
    document_version: 'FIXTURE version', locator: 'FIXTURE section',
    accessed_at: '2026-12-07T01:00:00Z', reviewed_at: '2026-12-07T02:00:00Z',
    review_status: 'reviewed', review: review(), specification_status: 'draft',
    license_note: 'Synthetic fixture; no third-party material.',
  };
}

export function entity() {
  return {
    schema_version: '0.1.0', record_type: 'entity', entity_type: 'scheme',
    id: 'fixture-scheme', name: 'FIXTURE scheme',
    review_status: 'reviewed', reviewed_at: '2026-12-07T02:00:00Z', review: review(),
    specification_status: 'draft', parameter_set_fixed: false,
    identifiers: [{ namespace: 'fixture', value: 'FIXTURE', claim_ids: ['fixture-identity'] }],
    claims: [{
      claim_id: 'fixture-identity', statement: 'FIXTURE identity statement.',
      basis: 'source_statement', evidence_ids: ['fixture-evidence'], scope: {},
      review_status: 'reviewed', reviewed_at: '2026-12-07T02:00:00Z', review: review(),
    }],
    dataset_classification: {
      risk_level: null, assessment_status: 'unassessed', claim_ids: [],
      scope: {}, missing_information: ['FIXTURE has no security assessment.'],
    },
  };
}

export function classifiedEntity() {
  const result = entity();
  const scope = {
    usages: ['FIXTURE usage'], security_properties: ['FIXTURE property'],
    attack_model: 'FIXTURE model', conditions: ['FIXTURE condition'],
  };
  result.claims.push({
    claim_id: 'fixture-classification', statement: 'FIXTURE mapping, no real security assertion.',
    basis: 'classification_mapping', evidence_ids: ['fixture-evidence'],
    source_claim_ids: ['fixture-identity'], scope,
    review_status: 'reviewed', reviewed_at: '2026-12-07T02:00:00Z', review: review(),
    rule_id: 'M-QV-001', methodology_version: '0.1.0',
    rationale: 'Synthetic fixture only.', risk_level: 'quantum-vulnerable',
  });
  result.dataset_classification = {
    risk_level: 'quantum-vulnerable', assessment_status: 'assessed',
    claim_ids: ['fixture-classification'], scope: structuredClone(scope), missing_information: [],
  };
  return result;
}

export function doc(record, collection = record.review_status === 'reviewed' ? 'reviewed' : 'candidates') {
  return { path: `data/${collection}/${record.id}.yaml`, collection, record };
}
