# Image optimization and provenance

The site serves WebP derivatives generated locally with `npm run optimize:images`.
The original files in `src/logos` and `src/cartas` are left untouched. The
optimizer resizes large images without upscaling and writes its outputs to
`public/cover.webp` and `src/assets/webp`.

| WebP asset | Source |
| --- | --- |
| `public/cover.webp` | `src/logos/Portada.jpeg` |
| `brand-mark.webp` | `src/logos/logo.jpeg` |
| `tarot-star.webp` | `src/cartas/la extrella.jpeg` |
| `tarot-high-priestess.webp` | `src/cartas/La Sacerdotisa Dorada.png` |
| `tarot-sun.webp` | `src/cartas/el sol.jpeg` |
| `tarot-hermit.webp` | `src/cartas/El Hermitaño.jpeg` |
| `tarot-temperance.webp` | `src/cartas/la templanza.jpeg` |
| `tarot-empress.webp` | `src/cartas/La Emperatriz_ Reina de la Naturaleza.png` |

## Tarot image provenance and rights

The supplied JPEG files for The Star, The Sun, The Hermit and Temperance contain
`images.openai.com` origin metadata. This suggests AI-generated content, but
the files do not include complete author, prompt, or license records. The
High Priestess PNG has no identifiable source metadata. The Temperance image
contains the text “Tarot Josnell”; its connection to a source or license has
not been verified, so it is not credited to that name here.

No file-level commercial license or attribution records were provided with
these images. Their integration was explicitly authorized by the project
owner, but this documentation does not claim public-domain status, exclusive
ownership, or worldwide clearance. Confirm the applicable rights before
redistribution or commercial use. The interface discloses that some
illustrations are AI-generated and describes them as digital reinterpretations,
not original Rider-Waite-Smith scans.
