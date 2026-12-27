# FB01 U8: keep authored line breaks in question stems

Owner docket v4 display fix **U8**, approved by Luke in the #20 housekeeping bundle (2026-12-27; "display fixes U1–U10, each as its own PR"). CSS only: `.stem` gets `white-space: pre-line`. No bank, key, grading or visual-renderer change.

**Why:** 21 standalone stems (all gpt_format7a/7b/7c/13/14/15 items, e.g. formula items such as pack-years, corrected sodium, A-a gradient) put an equation or list on its own line with `\n`. The stem rendered with `white-space: normal`, so the breaks collapsed and the equation ran into the sentence. No stem has leading or trailing whitespace or runs of spaces, so `pre-line` changes nothing else. Case-part stems have no `\n` and are untouched.

**Check:** Preview Lab render of `gpt_format14_pack_years_fib` before (`u8-before.png`, computed white-space normal, stem height 155 px) and after (`u8-after.png`, pre-line, 246 px, equation on its own line). Script `rcs.mjs`. Full local gate GATE_RC=0.
