# Divyank Garg: portfolio

Live at **https://divyankgarg1104.github.io**

A static site with no build step: HTML, CSS and JavaScript. It uses GSAP and Lenis, bundled in `assets/vendor`, for smooth scrolling, and a hand-written WebGL particle field (`field.js`).

## Updating content

All text lives in **`content.js`**. Edit it on github.com (open the file, click the pencil, then commit) and the site updates in about a minute.

| To do this | Do this |
|---|---|
| Add your photo | Upload a portrait as `assets/photo.jpg`, ideally 4:5 and around 1200px tall. It appears automatically. |
| Add your resume | Upload `assets/resume.pdf`. A Resume button appears in the hero. |
| Add a certificate | Upload a JPG preview (about 1600px wide, plus an optional smaller `-thumb.jpg`) and the PDF to `assets/certificates/`. Then copy an entry in `certificates` in `content.js`. Use `image`/`thumb` for the previews, `file` for the PDF, `verify` for the verification link and `ids` for codes visitors can copy. |
| Add a project | Copy an entry in `projects`. Use `links: [{ label: "GitHub", url: "..." }]` to add links. |
| Add a skill | Add `["Name", "core" / "working" / "exploring"]` to a group in `skills`. |
| Hide anything | Add `hidden: true` to it. |

## Colours

Change the variables at the top of `styles.css`, mainly `--teal` and `--indigo`. The particle colours are set near the end of the shader in `field.js`.

## Credits

Fonts: Geist (SIL OFL). Libraries: GSAP (free "no charge" licence) and Lenis (MIT).
