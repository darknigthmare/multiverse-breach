"""Guard the distinction between permitted quality revisions and closed refusals."""

import copy
from pathlib import Path
import tempfile
import unittest

from retryBulk import retry_audit


class RetryAuditTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporary.cleanup)
        self.gallery = Path(self.temporary.name)
        self.original = {'id': 'old', 'batch': 'wave-05', 'universe': 'Example', 'title': 'A', 'actorKey': 'actor-a',
                         'generation': {'status': 'generated', 'attempts': 1}, 'candidate': {'sha256': 'raw-a'},
                         'review': {'visualFit': 'failed-identity'}, 'canonicalFidelityApproved': False, 'runtimeIntegrated': False}
        self.revision = {**copy.deepcopy(self.original), 'id': 'new', 'batch': 'wave-07', 'old': {'sha256': 'raw-a'},
                         'candidate': {'sha256': 'raw-b'}, 'review': {'visualFit': 'review-required'},
                         'retryOf': {'batch': 'wave-05', 'entryId': 'old', 'status': 'quality-retry-not-provider-refusal'}}

    def test_quality_revision_remains_a_proposal_with_exact_original(self):
        audit = retry_audit(self.gallery, [self.original, self.revision], 'wave-07')
        self.assertEqual(audit['counts']['priorIssuesWithNewProposalThisBatch'], 1)
        self.assertEqual(audit['counts']['retryCanonicalApprovalsThisBatch'], 0)
        self.assertEqual(audit['entries'][0]['resolution'], 'new-proposal-review-required')
        self.revision['old']['sha256'] = 'another-file'
        with self.assertRaisesRegex(ValueError, 'PNG antérieur exact'):
            retry_audit(self.gallery, [self.original, self.revision], 'wave-07')

    def test_a_failed_correction_refusal_closes_the_target_even_if_a_png_exists(self):
        self.original['generationEvents'] = [{'status': 'generated'}, {'status': 'blocked', 'requestId': 'receipt', 'reason': 'Service refusal receipt'}]
        with self.assertRaisesRegex(ValueError, 'refusée'):
            retry_audit(self.gallery, [self.original, self.revision], 'wave-07')
        audit = retry_audit(self.gallery, [self.original], 'wave-07')
        self.assertEqual(audit['entries'][0]['category'], 'provider-refused')
        self.assertEqual(audit['entries'][0]['reason'], 'Service refusal receipt')
        self.assertFalse(audit['entries'][0]['retryEligible'])

    def test_omitting_retry_link_does_not_hide_an_earlier_refusal(self):
        self.original['generation'] = {'status': 'blocked', 'attempts': 1, 'requestId': 'receipt'}
        self.original['candidate'] = None
        self.revision.pop('retryOf')
        with self.assertRaisesRegex(ValueError, 'identité refusée'):
            retry_audit(self.gallery, [self.original, self.revision], 'wave-07')

    def test_a_later_refusal_closes_the_older_quality_entry_too(self):
        self.revision['generationEvents'] = [{'status': 'generated'}, {'status': 'blocked', 'requestId': 'receipt'}]
        audit = retry_audit(self.gallery, [self.original, self.revision], 'wave-07')
        old = next(row for row in audit['entries'] if row['entryId'] == 'old')
        self.assertFalse(old['retryEligible'])
        self.assertEqual(old['resolution'], 'refusal-no-retry')
        self.assertEqual(old['closedByLaterRefusal'], [{'entryId': 'new', 'batch': 'wave-07'}])
        self.assertEqual(audit['counts']['eligiblePriorQualityIssues'], 1)


if __name__ == '__main__':
    unittest.main()
