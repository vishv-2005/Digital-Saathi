# Digital Shaathi · Adults learning guide

The `women` branch contains the work on the original women’s portal and its development into the Adults guide. The public entry point is `/adults`. Existing `/women` links redirect there, and the implementation keeps its original directory and storage names.

## What learners can do

- Choose a topic from the dashboard, read a lesson and work through the corresponding practice decision. The dashboard offers learning paths for different adult audiences.
- Open the permission guide, explore government services, or select an emergency help guide. The video library supports audience filters and links to individual lessons.
- Review completed lessons and scenario results in the progress view. Resetting progress also resets the active activity state.

## How the guide works

[Adults.jsx](https://github.com/vishv-2005/Digital-Saathi/blob/4f4eba07a90a9547c7f1b259bffa377d6f71b188/src/pages/Adults.jsx) mounts [AdultsPortal.jsx](https://github.com/vishv-2005/Digital-Saathi/blob/4f4eba07a90a9547c7f1b259bffa377d6f71b188/src/features/women/AdultsPortal.jsx). The portal reads `view`, `module`, `lesson` and other selections from the URL. It routes a recognised topic ID to the shared adult topic component and routes the original modules to the women’s lesson and practice components. For example, `/adults?view=videos` loads the video library; `/adults?view=permissions` opens permission guidance.

[adultPaths.js](https://github.com/vishv-2005/Digital-Saathi/blob/4f4eba07a90a9547c7f1b259bffa377d6f71b188/src/features/adults/adultPaths.js) defines the topic and audience mappings. The [women feature directory](https://github.com/vishv-2005/Digital-Saathi/tree/4f4eba07a90a9547c7f1b259bffa377d6f71b188/src/features/women) contains the original learning modules, practice data, services and translations. [useWomenProgress.js](https://github.com/vishv-2005/Digital-Saathi/blob/4f4eba07a90a9547c7f1b259bffa377d6f71b188/src/features/women/useWomenProgress.js) combines the two curricula, validates saved IDs and restores completed lessons and scenario results from browser storage.

## Try it

Run `npm ci` and `npm run dev`. Visit `/women`, choose an Adults lesson, complete it and open `/adults?view=progress`. Reload and check the saved result. Switch the language before opening a video to check the localised library.

[Live site](https://digitalshaathi.com/) · [Integrated project guide](https://github.com/vishv-2005/Digital-Saathi/blob/main/README.md) · [Earlier project constitution](https://github.com/vishv-2005/Digital-Saathi/blob/a3aa3cb414b6eb81a844f1eb9c6d01f80521dada/README.md)
