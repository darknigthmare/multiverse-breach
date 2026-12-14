"""Checks for the offline gallery. No catalog mutation or source images needed."""
from collections import Counter
import importlib.util
from pathlib import Path
import tempfile
import unittest


SPEC = importlib.util.spec_from_file_location("gallery", Path(__file__).with_name("buildCgBibleGallery.py"))
gallery = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(gallery)


class GalleryTests(unittest.TestCase):
    def test_caption_belongs_to_the_selected_image(self):
        profile = {"characterId": "sio_lume"}
        master = {"sha256": "chosen"}
        published = {
            "characterId": "sio_lume",
            "assets": {"master": master},
            "title": {"fr": "Sio Lume — La note manquante"},
            "promptSummary": {"fr": "Une note oubliée."},
        }
        self.assertEqual(gallery.gallery_text(profile, "CG01", published, master),
                         ("La note manquante", "Une note oubliée."))
        with self.assertRaises(ValueError):
            gallery.gallery_text(profile, "CG01", published, {"sha256": "different"})
        with self.assertRaises(ValueError):
            gallery.gallery_text({"characterId": "other"}, "CG01", published, master)

    def test_technical_labels_do_not_expose_prompts(self):
        profile = {"characterId": "azael_vorn"}
        master = {"sha256": "selected"}
        published = {
            "characterId": "azael_vorn",
            "assets": {"master": master},
            "title": {"fr": "Azael Vorn — CG02 weaponSolo"},
            "promptSummary": {"fr": "Technical prompt"},
        }
        self.assertEqual(gallery.gallery_text(profile, "CG02", published, master),
                         ("La lanterne aux braises", ""))

    def test_apogee_keeps_the_eight_existing_portraits(self):
        slots = [(hero, n) for hero, numbers in gallery.GALLERY.items() for n in numbers]
        self.assertEqual(len(set(slots)), len(slots))
        self.assertEqual(Counter(gallery.delivery(*s) for s in slots),
                         Counter(new=112, essor=35, second=26, first=13, early=10))
        for hero in gallery.FIRST_PORTRAITS:
            self.assertEqual(list(gallery.GALLERY[hero]), list(range(1, 16)))
            self.assertEqual(gallery.delivery(hero, 1), "essor")
            self.assertTrue(all(gallery.delivery(hero, n) == "new" for n in range(2, 16)))

    def test_original_progress_excludes_na_and_separates_coverage_from_completion(self):
        # A pending correction still has a published image. A brief without
        # a verified reference does not count as ready in the originals audit.
        rows = [
            ["complete", "", "", "ACDN", 0, 1],
            ["partial", "", "", "PARF", 0, 1],
            ["no-art", "", "", "PPBB", 0, 1],
            ["external", "", "", "AAAA", 0, 0],
        ]
        refs = dict(subjects=3, verified=2, missing=["no-art"])
        expected = dict(available=4, applicable=11, subjectsIllustrated=2, subjectsComplete=1,
                        portraits=1, portraitsApplicable=3,
                        unproduced=7, readyForGeneration=1)
        self.assertEqual(gallery.original_progress(rows, refs, expected), expected)
        for key in expected:
            with self.subTest(key=key), self.assertRaises(ValueError):
                gallery.original_progress(rows, refs, {**expected, key: expected[key] + 1})

    def test_complete_originals_have_no_unproduced_slots(self):
        rows = [["hero", "", "", "A" * 15, 0, 1]]
        refs = dict(subjects=1, verified=1, missing=[])
        expected = dict(available=15, applicable=15, subjectsIllustrated=1, subjectsComplete=1,
                        portraits=1, portraitsApplicable=1,
                        unproduced=0, readyForGeneration=0)
        self.assertEqual(gallery.original_progress(rows, refs, expected), expected)

    def test_folder_only_export_verifies_every_byte_and_refuses_overwrite(self):
        data, media = {"title": "</script>"}, {"cg01.webp": b"test-bytes"}
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp) / "gallery"
            expected = gallery.render_files(data, media)
            gallery.publish(output, data, media, with_zip=False)
            self.assertFalse((Path(temp) / "gallery.zip").exists())
            gallery.verify(output, expected, with_zip=False)
            self.assertIn(br"\u003c/script>", (output / "index.html").read_bytes())
            with self.assertRaises(ValueError):
                gallery.publish(output, data, media, with_zip=False)
            for name in expected:
                with self.subTest(name=name):
                    path = output / name
                    path.write_bytes(b"tampered")
                    with self.assertRaises(ValueError):
                        gallery.verify(output, expected, with_zip=False)
                    path.write_bytes(expected[name])
            (output / "extra.txt").touch()
            with self.assertRaises(ValueError):
                gallery.verify(output, expected, with_zip=False)


if __name__ == "__main__":
    unittest.main()
