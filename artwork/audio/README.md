# Invitation soundtrack

Created with the Sound plugin for this project's requested invitation audio. The original take is 62.3 seconds, stereo 48 kHz PCM. No uploaded or externally fetched music was used.

The generation brief requested an intimate dry palm-leaf unfolding rustle, sacred-thread swish and delicate brass-bell shimmer at 0–2.3 seconds, then very mild, vocal-free Tamil wedding instrumental music at 72 BPM: lyrical bamboo flute, delicate veena, soft distant nadaswaram, tanpura and restrained mridangam. The melody was explicitly requested to be newly composed, with a gentle loop-friendly cadence and no recognizable existing tune.

The original WAV and matching private continuation are preserved under the same base name in ignored `.local/audio-sources/`. The downloadable final is `invitation-soundtrack.wav`; the deployed file is `../../public/audio/invitation-soundtrack.mp3`. Editing used FFmpeg loudness normalization to -20 LUFS / -2 dBTP with a 30 ms entrance fade and 250 ms final fade. No new notes, instruments or sounds were synthesized locally. The MP3 is 128 kbps stereo.

Validation: both files decode; WAV duration is 62.300 seconds and MP3 duration including encoder padding is 62.328 seconds. The final PCM peak is -1.99 dBFS and RMS is -22.51 dBFS; no clipping or digital silence was found. Audio audition was unavailable in this tool environment, so instruments, absence of vocals and the perceptual transition/loop could not be verified by listening. Review the supplied player and the actual phone before publishing if those details need adjustment.

The application plays the opening segment once on Open Invitation, reduces player volume for the background segment at 2.3 seconds, then repeats from 2.3 seconds after the track ends. The mute button and device volume remain available. Reduced motion removes the visual delay but does not change the guest's explicit audio gesture. Browser tests verify actual native playback, seeking, mute persistence, failure handling and video coordination; Chrome mobile emulation is not a physical iPhone/Android test.
