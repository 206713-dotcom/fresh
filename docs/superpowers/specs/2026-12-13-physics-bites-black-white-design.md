# Physics Bites: black and white look

**Intent.** Linze asked for Physics Bites to be "white and black themed and much more better". The purple Quilio look goes; Physics Bites should look clean and grown-up, like Fresh's newer sites (Elements, PyQuest).

**Approaches.**
- Elements style (picked): black by default, light grey reading sections with white cards, a sun/moon button for a white screen. Matches Fresh's other new sites, one stylesheet change plus a few colour tables in the scripts.
- Pure monochrome with no colour at all: rejected, right/wrong and the simulations need colour to mean something.
- Only a white theme: rejected, Linze asked for black and white.

**Design.**
- White by default (Linze's ask after the first version); sun/moon button in the top bar for a black screen, saved in the browser (`pb-theme`), set in the page head before drawing.
- No purple. Accent is white (black on the white screen). Course dots stay (IGCSE blue, A Level pink, Olympiad amber); green and red stay for right and wrong.
- Video screen, simulations, intro film and home model: true black with white and grey lines; colour only where it means something. They stay dark on both screens, like Elements' board.
- Type: Inter (bundled from Elements) or SF Pro on Apple; bigger headings, more space; soft buttons (gentle gradient, small lift on hover).
- Unchanged: content, videos, voice, questions, marking, the Fresh header, Freshly and GIS Points.

**Non-goals.** No new features, no layout rebuild of the video player or tests beyond restyling.

**Left to the builder.** Exact greys, spacing, and how each canvas is recoloured.
