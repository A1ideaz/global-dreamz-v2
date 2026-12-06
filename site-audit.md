# globaldreamz.com — site audit (Dec 2026)

What the current site is, what's wrong with it, and how the prototype in `index.html` answers each point.

## What's there today
- **~17 pages**: Home, About, Contact, FAQ, plus 9 "thought-bubble" answer pages (achieve dreams, application proposition, which country, what university, trending programs, secure aid, expertise, feedback) and a hover-only "More Data" menu (Application Timeline, Countries & Opportunities, University Rankings, Programs & Options, Statistics).
- **Look**: a hand-sketched notebook illustration with question bubbles. Charming idea, but every bubble is a flat PNG with an invisible `onclick` div on top.
- **Content**: strong and specific (three application models, aid types, profile mix, university lists, timeline table, honest FAQ on fees vs. commission-based agents). The content is the asset; the delivery is the problem.

## Problems found
| # | Issue | Impact |
|---|---|---|
| 1 | No `<meta name="viewport">` and a fixed-width layout | Unusable on phones, where most students browse |
| 2 | Mixed content: jQuery and both Google Fonts load over `http://` and are blocked on HTTPS | Scripts and fonts fail; console errors |
| 3 | Questions are text baked into images; links are `onclick` divs | Not crawlable (SEO), not keyboard- or screen-reader-accessible |
| 4 | "More Data" menu opens on mouse hover only | Five pages unreachable on touch devices |
| 5 | Broken characters (�) from encoding mismatch; typos ("Gloabl", "Oppurtunities", "Mircro") | Looks unmaintained |
| 6 | Stale content: © 2012, "from Apr 2013 we are planning…", 2005-era ranking URLs, UK/Australia notes about 2009–2012 | Erodes trust |
| 7 | Statistics page is images only, with no text | Data can't be read, indexed or updated |
| 8 | Register link points to a third-party host; Twitter link uses old `#!` URL; blog on a separate install | Fragmented journey |
| 9 | No clear call to action beyond an email address (form behaviour not tested — it would send to the real inbox) | Leads lost |
| 10 | Single long testimonial in a raw text block | Social proof buried |

## What the prototype does
- One responsive site (`index.html` + `assets/`) with 11 hash-routed views; works from disk or any static host.
- Keeps the brand's idea — dreamers' questions, balloons, "Propelling Aspirations" — redrawn as animated SVG: rising balloons, a flight path from Chennai & Bangalore, floating question bubbles that are real, accessible links.
- All the original content, regrouped: Home · About · How we help · Destinations · Universities · Programs · Funding · Timeline · FAQ · Stories · Contact. Typos and encoding fixed; nothing new claimed.
- The timeline table becomes an interactive planner (intake × track). The FAQ is an accordion. University lists are filterable by region.
- Motion is CSS/SVG only (no libraries) and switches off under `prefers-reduced-motion`. Light and dark themes are supported.

## Still needed from Global Dreamz before launch
- Current numbers for the Statistics page (the originals are images only and weren't reused).
- Refreshed UK / Australia / rankings notes, plus up-to-date phone, office addresses and chat hours.
- More testimonials (only one exists), with students' permission.
- A real form endpoint (the prototype's form shows a confirmation but sends nothing).
