# The operator's packet: a worked example

This is the first message of a pass that an operator called the clearest
of six. The request was "the docs doubled on this branch, SPEC.md alone is
like 9k words, cut the bloat". Each part is labelled with its job.

> **The state.** I have not changed anything in the repo yet. I measured,
> cut one section of SPEC on a scratch copy, and need two answers before I
> do the rest.
>
> **Where the size is.** The 24 documents went from 19,372 words on `main`
> to 39,363. Six files hold 92% of the growth:
>
> | file | main | now | growth |
> |---|---|---|---|
> | SECURITY_MODEL.md | 947 | 6,012 | +5,065 |
> | SPEC.md | 6,155 | 9,842 | +3,687 |
> | store/README.md | 569 | 3,483 | +2,914 |
>
> **What it is made of.** It is mostly proof, not new rules. On `main`
> these docs had no `file.js:line` citations. Now four of them hold 277.
> Two of them quote 77 test names in full, which is 1,107 words.
>
> **What a count ruled out.** Code and tests cite SPEC 220 times, and
> every section except two is cited. So cutting unused sections will not
> do it. The cut has to happen inside sections.
>
> **The sample.** I cut SPEC §8, the largest section, by one rule: SPEC
> says what apply must do, and does not prove it.
>
> | SPEC §8 | words |
> |---|---|
> | main | 717 |
> | now | 2,053 |
> | draft | 817 |
>
> Before: `spec-s8.before.md`. After: `spec-s8.draft.md`. The draft keeps
> every rule, rejection reason, key and constant. It drops all 39 line
> citations, the quoted test names, and several hundred words of argument
> for why the rules are sufficient.
>
> **Decision 1: is that what SPEC is for?** My default is yes. The catch
> is that this reverses work this branch did on purpose: commits put the
> proof next to each rule. If you want SPEC to stay self-proving, the
> draft is wrong and SPEC stays near 9k.
>
> **Decision 2: may true statements be deleted?** My default is yes. Where
> an argument exists only in SPEC and nothing cites it, I delete it and do
> not move it. If every fact must survive somewhere, the total comes down
> much less.
>
> **The expected result.** With both defaults, about 25k words in all and
> SPEC near 7k. That is an estimate from one section, not a measurement.

## Why it works

- The operator can read the two files and see what a cut section looks
  like. The decision is about text on the page, not about a plan.
- Each decision names what it costs. "This reverses work the branch did on
  purpose" is the sentence an operator most needs and least expects.
- It says what the evidence ruled out, so the operator does not suggest it.
- It marks its estimate as an estimate.

## What the weak versions did

- One listed the search commands it had run in place of the text they
  found. The operator could not judge a single cut.
- One gave a table of estimated sizes per document and a plan, with no
  sample. The operator called it impossible to decide from.
- One showed a sample and asked how deep to cut, and never asked whether
  the blocks were needed at all.

## The sample for each domain

| Domain | Show |
|---|---|
| comments | the comment block with the code under it, before and after, and any block you would delete whole |
| tests | the bodies of both tests of a pair you call a repeat, and the name you propose for a file |
| documents | the section before and after |
| commit messages | the message before and after |
