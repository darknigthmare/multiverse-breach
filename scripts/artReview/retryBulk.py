"""Classify documented setbacks without changing any executed generation receipt."""

import json


def blocked_events(row):
    events = row.get('generationEvents') or [row['generation']]
    return [event for event in events if (event.get('generation') or event).get('status') == 'blocked']


def subject_key(row):
    identity = row.get('actorKey') or row.get('actorId')
    return (row['universe'], identity) if identity else None


def retry_audit(gallery, entries, batch):
    by_id = {row['id']: row for row in entries}
    refused_identities = set()
    closures = {}
    for row in entries:
        key = subject_key(row)
        if key and key in refused_identities and row['generation'].get('attempts', 0):
            raise ValueError('Une identité refusée dans une vague antérieure ne peut pas être relancée : ' + row['id'])
        if key and blocked_events(row):
            refused_identities.add(key)
            closures.setdefault(key, []).append(row)
    manual = {}
    included_batches = {row['batch'] for row in entries}
    for path in sorted((gallery / 'bulk').glob('wave-*/known-quality-issues.json')):
        for issue in json.loads(path.read_text())['entries']:
            if issue['batch'] not in included_batches:
                continue
            original = by_id.get(issue['entryId'])
            if not original or original['batch'] != issue['batch']:
                raise ValueError('Revue antérieure de reprise introuvable : ' + issue['entryId'])
            manual[issue['entryId']] = issue
    retries = {}
    for row in entries:
        link = row.get('retryOf')
        if not link:
            continue
        original = by_id.get(link.get('entryId'))
        if (not original or original['batch'] != link.get('batch')
                or original['batch'] >= row['batch'] or not original.get('candidate')
                or link.get('status') != 'quality-retry-not-provider-refusal'):
            raise ValueError('Lien de reprise invalide : ' + row['id'])
        if blocked_events(original):
            raise ValueError('Une demande refusée ne peut pas être relancée : ' + row['id'])
        if (row.get('old') or {}).get('sha256') != original['candidate']['sha256']:
            raise ValueError('La reprise doit conserver le PNG antérieur exact : ' + row['id'])
        if not str(original.get('review', {}).get('visualFit', '')).startswith('failed') and original['id'] not in manual:
            raise ValueError('La reprise doit citer un écart visuel documenté : ' + row['id'])
        retries.setdefault(original['id'], []).append(row)
    records = []
    reference_deferrals = {}
    deferred_path = gallery / 'bulk' / batch / 'reference-deferrals.json'
    if deferred_path.is_file():
        reference_deferrals = {item['entryId']: item for item in json.loads(deferred_path.read_text())['entries']}
    for row in entries:
        refused = blocked_events(row)
        quality = str(row.get('review', {}).get('visualFit', '')).startswith('failed') or row['id'] in manual
        render = row.get('technical', {}).get('renderMeasurement')
        technical = bool(render and not render['allNonzeroMarginEightPercent'])
        if not (refused or quality or technical):
            continue
        proposals = retries.get(row['id'], [])
        closed_elsewhere = [item for item in closures.get(subject_key(row), []) if item['id'] != row['id']]
        eligible_at_start = quality and row['batch'] < batch and not refused and not any(item['batch'] < batch for item in closed_elsewhere)
        category = 'provider-refused' if refused else 'quality-failed' if quality else 'technical-rendering-issue'
        quality_reason = manual.get(row['id'], {}).get('reason') or row.get('review', {}).get('visualFit')
        if refused:
            receipt = refused[-1].get('generation') or refused[-1]
            reason = receipt.get('reason') or row['generation'].get('reason') or 'Refus de l’outil ; consulter le reçu exact.'
        elif quality:
            reason = quality_reason
        else:
            reason = 'Marge sur tous les pixels d’alpha non nul inférieure à 8 % ; mesure technique, sans verdict d’identité.'
        records.append({'entryId': row['id'], 'batch': row['batch'], 'title': row['title'],
                        'category': category, 'qualityIssue': quality, 'reason': reason,
                        'qualityReason': quality_reason if quality else None,
                        'retryEligible': bool(quality and not refused and not closed_elsewhere),
                        'eligibleAtBatchStart': bool(eligible_at_start),
                        'closedByLaterRefusal': [{'entryId': item['id'], 'batch': item['batch']} for item in closed_elsewhere],
                        'referenceDeferral': reference_deferrals.get(row['id']),
                        'refusedEvents': refused, 'renderMeasurement': render,
                        'retries': [{'entryId': item['id'], 'batch': item['batch'],
                                     'status': item['generation']['status'],
                                     'visualFit': item.get('review', {}).get('visualFit'),
                                     'canonicalFidelityApproved': item['canonicalFidelityApproved'],
                                     'runtimeIntegrated': item['runtimeIntegrated']} for item in proposals],
                        'resolution': 'refusal-no-retry' if refused or closed_elsewhere else 'new-proposal-review-required' if proposals else 'source-needed-before-correction' if quality else 'measure-before-import'})
    selected = [row for row in entries if row['batch'] == batch and row.get('retryOf')]
    counts = {'trackedBulkTargets': len(entries), 'documentedQualityIssues': sum(row['qualityIssue'] for row in records),
              'targetsWithProviderRefusal': sum(row['category'] == 'provider-refused' for row in records),
              'refusedBulkCalls': sum(len(row['refusedEvents']) for row in records),
              'eligibleQualityIssues': sum(row['retryEligible'] for row in records),
              'eligibleIssuesWithNewProposal': sum(row['retryEligible'] and any(item['status'] == 'generated' for item in row['retries']) for row in records),
              'technicalOnlyTargets': sum(row['category'] == 'technical-rendering-issue' for row in records),
              'retryTargetsThisBatch': len(selected),
              'retryProposalsThisBatch': sum(row['generation']['status'] == 'generated' for row in selected),
              'retryCanonicalApprovalsThisBatch': sum(row['canonicalFidelityApproved'] for row in selected),
              'eligiblePriorQualityIssues': sum(row['eligibleAtBatchStart'] for row in records),
              'priorIssuesWithNewProposalThisBatch': sum(row['eligibleAtBatchStart'] and any(item['batch'] == batch and item['status'] == 'generated' for item in row['retries']) for row in records)}
    return {'schemaVersion': 1, 'batch': batch,
            'scope': 'Documented bulk-wave setbacks and linked quality retries. A new PNG is a proposal, not proof the defect is resolved. Technical-only alpha observations are not identity rejections. Provider refusals stay closed.',
            'counts': counts, 'entries': records,
            'priorRefusalReceipts': f'bulk/{batch}/prior-refusal-receipts.json' if (gallery / 'bulk' / batch / 'prior-refusal-receipts.json').is_file() else None,
            'rules': ['Do not retry or rephrase any known provider refusal.',
                      'Keep exact old PNGs and original generation receipts.',
                      'Require a documented quality defect and qualified references before correction.',
                      'Count repeated identities once per production target; these are not new roster members.',
                      'No canonical approval or gameplay integration is inferred.']}
