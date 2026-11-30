# Webflow content migration

Source: https://rhr-portfolio.webflow.io/

The existing Next.js design remains the visual system: fluted orange hero, pill navigation, rolling button labels, numbered section badges, large type, white/gray section backgrounds, rounded project previews and dark oversized footer lettering.

| Previous Webflow content                            | Current page                                    |
| --------------------------------------------------- | ----------------------------------------------- |
| Hero, availability and six capability cards         | Hero and capability strip                       |
| Four career statistics                              | Career statistics                               |
| Selected Work: six Projects and three Templates     | Work tabs with nine complete case-study dialogs |
| What I Do: six services                             | Service accordions                              |
| My Process: five steps (hidden in source)           | Process, with sequential numbering 01–05        |
| About Me, photo, biography, resume and social links | About                                           |
| Why Hire Me: four reasons                           | Why Hire Me                                     |
| My Journey: four roles and two education entries    | Experience and education timeline               |
| My Tech Stack: five groups                          | Tech Stack                                      |
| Project/opportunity CTA, WhatsApp and email         | Contact CTA                                     |
| Rifat footer                                        | Personal footer                                 |

Removed the Axion-only Journal, FAQ, contact form, partner certification badge, sample Narrativ/Luminar work, agency copy, London clock and dated agency availability. Removed the old agency photos and videos.

## Content decisions

- All nine case studies retain Overview, My Role, The Challenge, The Solution, Technology Used, Outcome and the original project metadata. Full original screenshots can be expanded in each dialog.
- The source card for Callium repeats CropIntel’s agritech description and points to the wrong live site. The migrated card uses Callium’s own detailed case study description and live URL (`https://callium.webflow.io/`). Original imported card text remains in the data file for traceability.
- The source Boutique Suites dialog repeats Freedom Fun’s summary. Its migrated summary uses the correct Boutique Suites card copy. The full Boutique Suites case study remains intact.
- Domiq’s card and detail title differ (`Domiq` / `Domiq - Home Services`); the importer matches both and preserves the complete detail record.
- Corrected “Webfiow” to “Webflow” in the rendered services introduction. The imported wording is preserved in the data file.
- The source hides both Process and Testimonials. Process contains relevant personal content and is included in the new page. Testimonials contain seven duplicate “Nova / Ava Sinclair / Finova” placeholder quotes; this content is preserved in `data/portfolio.json` with `hiddenInSource: true` and is not presented as Rifat’s client feedback.
- The generic `https://instagram.com` link remains in the imported source data. Only the source’s personal LinkedIn, email and WhatsApp destinations are rendered as personal contact links.
- Decorative graphics from the old purple layout are not used as backgrounds; the current orange/white design supplies the visual treatment. Original portfolio photographs, screenshots and technology icons are locally available through the asset manifest.
- External contact and project links are destinations only. Migration does not send messages or edit the live Webflow site.

## Motion update

All content now uses hyphens in place of em dashes, including the imported records, project names and metadata. The importer applies this normalization before matching project records. The section structure remains unchanged; animations enhance the current portfolio and its existing service accordions.
