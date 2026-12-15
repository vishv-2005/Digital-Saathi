import json
import sys
import tempfile
import unittest
import wave
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SCRIPTS))

from generate_kids_audio import collect_jobs, normalize_lesson_id, wav_info  # noqa: E402


def write_wav(path, seconds=1.0, rate=24000, channels=1):
    path.parent.mkdir(parents=True, exist_ok=True)
    frames = int(seconds * rate)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(channels)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes(b"\x00\x00" * frames * channels)


class WavInfoTest(unittest.TestCase):
    def test_valid_wav(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "a.wav"
            write_wav(p, seconds=1.5)
            info = wav_info(p)
            self.assertIsNotNone(info)
            self.assertAlmostEqual(info[0], 1.5, places=3)
            self.assertEqual(info[1], 24000)
            self.assertEqual(info[2], 1)

    def test_missing_and_invalid(self):
        with tempfile.TemporaryDirectory() as tmp:
            self.assertIsNone(wav_info(Path(tmp) / "missing.wav"))
            bad = Path(tmp) / "bad.wav"
            bad.write_bytes(b"not a wav")
            self.assertIsNone(wav_info(bad))


class LessonIdTest(unittest.TestCase):
    def test_normalize(self):
        self.assertEqual(normalize_lesson_id("3"), "kv-3")
        self.assertEqual(normalize_lesson_id("kv-3"), "kv-3")
        with self.assertRaises(SystemExit):
            normalize_lesson_id("lesson-three")


class CollectJobsTest(unittest.TestCase):
    def test_cache_and_paths(self):
        with tempfile.TemporaryDirectory() as tmp:
            cfg = {"AUDIO_ROOT": tmp}
            manifest = {
                "lessons": [{
                    "lessonId": "kv-1",
                    "scenes": {
                        "en": [{"sceneId": "s1-intro", "text": "Hello"},
                               {"sceneId": "s2-situation", "text": "World"}],
                        "hi": [{"sceneId": "s1-intro", "text": "नमस्ते"}],
                        "gu": [],
                    },
                }],
            }
            cached = Path(tmp) / "kv-1/en/01-s1-intro.wav"
            write_wav(cached)

            jobs = collect_jobs(manifest, cfg)
            self.assertEqual(len(jobs), 3)
            by_key = {(j["lessonId"], j["language"], j["sceneId"]): j for j in jobs}
            self.assertTrue(by_key[("kv-1", "en", "s1-intro")]["cached"])
            self.assertFalse(by_key[("kv-1", "en", "s2-situation")]["cached"])
            self.assertEqual(
                Path(by_key[("kv-1", "en", "s2-situation")]["out"]),
                Path(tmp) / "kv-1/en/02-s2-situation.wav",
            )

            forced = collect_jobs(manifest, cfg, force=True)
            self.assertFalse(any(j["cached"] for j in forced))


if __name__ == "__main__":
    unittest.main()
