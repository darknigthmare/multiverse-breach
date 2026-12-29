import json
from pathlib import Path
import unittest
from buildContinuous import events,totals

class ProductionLedger(unittest.TestCase):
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
