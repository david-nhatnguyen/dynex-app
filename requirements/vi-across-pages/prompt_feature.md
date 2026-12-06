# Vietnamese across pages — requirement

Clicking **VI** only swaps nodes that already have `data-vi` (header, hero, footer). The rest of every page stays English. The choice is stored in `localStorage` (`dynex-lang`) but there is nothing to swap on the next page.

## Change

In `loadDocument`, after the English body is finished, stamp `data-vi` on visible text for every page.

- Leaf elements get the attribute on the tag. Mixed text gets a `<span data-vi>`.
- Skip `script` and `style`.
- Skip emails, phones, material codes, acronyms (FDM, ISO, alloy grades), and the wordmark DYNE.
- Exact Vietnamese for DYNEX lines (nav, hero, four services, footer, plant captions, quote). Other English sentences go through the same glossary so they do not stay English.
- EN stays the default HTML. VI still runs in the existing `dynex-lang` script, including when the saved language is `vi` on the next page.

## Done when

Home and about HTML contain `data-vi` beyond the header. “Learn more →” is still the English text inside the link. `pnpm typecheck` and `lib/dynex-lang.test.ts` pass.
