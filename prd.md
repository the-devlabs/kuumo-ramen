#1. Project Overview
Hi chat I was wanting to make a website for a restaurant. Just like this site : https://akaneyajapan.com/en/ like an exact replica of this site. And for it will upload some videos in a folder named reference-material and I want you to go there see it and make the site acordingly and also I will be adding ome instructions and screen by screen deductions of the site and as you get them and finalized the thing we will move on to the next screen and so on. Make a file named working.md having all the code logic and changes that will be made like where and what changes. Also If you find someting more or different in your inspection of thr site then add that detail too the primary goal is resemblence. Make the file and folder structure as clean as possible. Mkae the project in nextjs javascript 


Before building the screens, you need the core visual assets.

Color Palette:

Background: #0a0a0a (Rich Black) or #111111 (Soft Charcoal). The site is dark to mimic a dimly lit restaurant.

Text (Primary): #f0f0f0 (Off-White) or #e5e5e5. Never use pure white (#fff) on black; it causes eye strain.

Text (Muted): #999999 (Grey) for subtitles or secondary info.

Accents: Golden-Brown (#c5a065 or similar) used sparingly for active states or emphasis (mimicking the glow of embers).

Typography:

Headings (English/European): A refined Serif font. Suggested: Playfair Display or Cinzel (lighter weights).

Body Text: A clean Sans-Serif. Suggested: Lato, Montserrat, or Roboto (light weights, wide letter-spacing).

Japanese Characters: A Mincho (Serif) style font to match the English headings. Suggested: Noto Serif JP.

Layout & Spacing:

Grid: Single column for mobile; varied 2-column or offset grids for desktop.

Padding: Massive vertical padding (100px to 200px) between sections to create a "slow" scrolling pace.

Effects:

Scroll: Smooth scrolling (scroll-behavior: smooth).

Fade-Ins: Elements should likely translate up (translateY(20px)) and fade in (opacity: 0 -> 1) as they enter the viewport.

II. Screen-by-Screen Deduction
Screen 1: The Hero (Landing)
Goal: Immersion. Establish the atmosphere immediately.

Background:

Asset: A full-screen video loop (<video autoplay muted loop>) acting as a cover.

Content: Close-ups of glowing Binchōtan charcoal, searing meat, or smoke rising.

Overlay: A black overlay with opacity (rgba(0,0,0,0.4)) to ensure text readability.

Header (Navigation):

Placement: Fixed at the top (position: fixed; top: 0; width: 100%;).

Logo: Centered or Top-Left. White SVG logo of "Akaneya".

Menu: "Hamburger" icon (three lines) on the Top-Right or Top-Left.

Language Selector: Small text list (ES | JP | EN | FR) often tucked in a corner.

Center Content:

Text: "Fire, tradition, and the most exclusive wagyū transport us to a small sumibiyaki in Kyoto."

Typography: Serif, centered, large (2rem+), high contrast.

Animation: Text should slowly fade in after the page load (delay: 0.5s).

Footer of Hero:

Element: A "Scroll Down" indicator (a line or arrow animating up and down) or simple links like "Reservations" anchored at the bottom.

Screen 2: The "History" (Narrative)
Goal: Storytelling. Clean text layout.

Layout:

Desktop: Split screen or heavy indentation. The text does not span the full width; it occupies a central column (approx 600-800px width).

Heading:

Text: "歴史 HISTORY"

Style: Vertical stacking (Japanese character on top, English below) or side-by-side with a separator.

Timeline Content:

Years (2009, 2011...): Bold, serif font.

Description: The text describes the journey from Kyoto to Barcelona/Madrid.

Styling: Align text to the left or center. Use significant line-height (1.8) for readability.

Interaction: As you scroll, each year/paragraph block should fade in individually.

Screen 3: The Chef (Profile)
Goal: Authority and Human Connection.

Layout:

Desktop: 2-Column Grid.

Left/Right Column: High-quality portrait of Chiho Murata (Chef). The image should be desaturated or have high contrast to match the dark theme.

Opposite Column: Text biography.

Typography:

Name: "村田知穂 CHIHO MURATA" in large Serif font.

Body: Biography text justifying her connection to Shizuoka and the ingredients (Crown Melon, Matsusaka Beef).

Asset: The image might have a subtle "parallax" effect (moving slightly slower than the scroll speed) to add depth.

