# Bundled font permissions and provenance

The active families are **IBM Plex Sans Arabic** and **IBM Plex Sans**, official unmodified WOFF2 files at weights 400, 500 and 600. They replace Tajawal and Manrope under the owner's final corporate refinement instruction. The original logo lettering is unchanged. Shamel binaries have never been extracted or bundled.

Source: [IBM/plex](https://github.com/IBM/plex), revision `ba3013d72a8419a22c758cc51c44e04ac7ea565b`. Exact upstream URLs, SHA-256 hashes and byte counts for all six files are in [provenance.json](provenance.json). Arabic uses upstream complete WOFF2; Latin uses the upstream Latin1 subset. No local outlines, names, glyphs or font programs were modified. Keeping the official files also preserves the reserved font names under the licence.

Both families are SIL Open Font License 1.1. Full IBM copyright and licence notices are distributed in [plex-sans-arabic-OFL.txt](ibm-plex/plex-sans-arabic-OFL.txt) and [plex-sans-OFL.txt](ibm-plex/plex-sans-OFL.txt). Licence text line endings are normalized; substantive notices are unchanged. Distribution must retain those notices.

The six source files total **290,588 bytes**. This is installed source size, not a claim that every page requests every file. Locale-specific CSS and font use determine actual requests; measured evidence is in the final review. Files are self-hosted through Next local-font, `display: swap`, explicit weights, adjusted Arial fallback and no synthetic weight. Preloading is disabled to avoid fetching unused language faces.

The earlier Tajawal/Manrope OFL notices remain as historical attribution for preserved commits; those families are no longer delivered by the current application. Only the six IBM WOFF2 filenames are allowed through Git's restricted-font rules. Original identity files and restricted fonts remain excluded.
