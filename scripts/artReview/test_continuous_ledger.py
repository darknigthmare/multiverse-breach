import json
from pathlib import Path
import unittest
from buildContinuous import events,totals,assert_refusal_closures

class ProductionLedger(unittest.TestCase):
    def test_uncalled_prop_closed_by_body_refusal_is_not_another_provider_call(self):
        rows=[{'id':'body','actorKey':'same','generation':{'status':'blocked','attempts':1}},
              {'id':'prop','actorKey':'same','generation':{'status':'blocked','attempts':0}},
              {'id':'other-prop','actorKey':'same','generation':{'status':'deferred-subject-closure','attempts':0}},
              {'id':'running','generation':{'status':'not-started','attempts':1}}]
        report=totals(rows)
        self.assertEqual((report['callsStarted'],report['refusedCalls'],report['inFlightCalls']),(2,1,1))
        self.assertEqual((report['refusedTargets'],report['refusedSubjects'],report['closedTargetsWithoutCall']),(1,1,2))

    def test_technical_failure_keeps_previous_native_without_refusal_or_pending_call(self):
        row={'generation':{'status':'technical-failure','attempts':2},'candidate':{'sha256':'old'},'attempts':[{'generation':{'status':'generated','attempts':1},'candidate':{'sha256':'old'}},{'generation':{'status':'technical-failure','attempts':1},'candidate':None}]}
        report=totals([row])
        self.assertEqual((report['callsStarted'],report['successfulCalls'],report['technicalFailedCalls'],report['refusedCalls'],report['inFlightCalls']),(2,1,1,0,0))
        self.assertEqual((report['currentCandidates'],report['distinctRawOutputs']),(1,1))

    def test_real_archived_stage_input_failure_is_finished_after_exact_retry(self):
        p=Path(__file__).resolve().parents[2]/'docs/dev/art-review/continuous/checkpoints/checkpoint-0008/stages.json'
        row=next(r for r in json.loads(p.read_text())['entries'] if r['id']=='continuous-oc-stage-roman_forum_four_eras-architecture')
        report=totals([row])
        self.assertEqual((report['callsStarted'],report['successfulCalls'],report['technicalFailedCalls'],report['refusedCalls'],report['inFlightCalls']),(2,1,1,0,0))
        row['generationEvents']=events(row)
        self.assertEqual(totals([row])['technicalFailedCalls'],1,'A second history alias must not double-count the same failed call.')

    def test_refused_equipment_closes_later_body_variant_of_same_actor(self):
        prop={'id':'equipment','actorKey':'same-actor','generation':{'status':'blocked','startedAt':'2026-01-01T10:00:00Z','completedAt':'2026-01-01T10:01:00Z'}}
        body={'id':'body','actorKey':'same-actor','generation':{'status':'generated','startedAt':'2026-01-01T09:00:00Z'}}
        assert_refusal_closures([prop,body])
        body['generation']['startedAt']='2026-01-01T10:02:00Z'
        with self.assertRaises(ValueError):assert_refusal_closures([prop,body])

    def test_real_archived_airlock_counts_both_native_attempts(self):
        p=Path(__file__).resolve().parents[2]/'docs/dev/art-review/continuous/checkpoints/checkpoint-0003/stages.json'
        row=next(r for r in json.loads(p.read_text())['entries'] if r['id']=='continuous-stage-spacesuit-airlock-ground')
        report=totals([row])
        self.assertEqual((report['callsStarted'],report['successfulCalls'],report['distinctRawOutputs'],report['inFlightCalls']),(2,2,2,0))

    def test_pending_quality_call_preserves_current_image_without_fake_success(self):
        row={'generation':{'status':'not-started','attempts':2},'candidate':{'sha256':'old'},'candidateHistory':[{'generation':{'status':'generated'},'candidate':{'sha256':'old'}}]}
        report=totals([row])
        self.assertEqual((report['currentCandidates'],report['successfulCalls'],report['distinctRawOutputs'],report['inFlightCalls']),(1,1,1,1))

    def test_refused_edit_keeps_earlier_png_and_separate_refusal(self):
        row={'generation':{'status':'blocked','attempts':2},'candidate':{'sha256':'old'},'attempts':[{'generation':{'status':'generated'},'candidate':{'sha256':'old'}},{'generation':{'status':'blocked'},'candidate':None}]}
        report=totals([row])
        self.assertEqual((report['currentCandidates'],report['successfulCalls'],report['refusedCalls'],report['distinctRawOutputs'],report['inFlightCalls']),(1,1,1,1,0))

if __name__=='__main__':unittest.main()
