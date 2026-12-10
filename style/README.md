# Styles

A style guide composes [the rules](../rules/) into one form for one artifact,
in one voice. A writer, human or model, loads `style/<style>/<artifact>.md`
and writes the artifact from that file alone.

| Style | Its stance | pr | commit | docs | comments | tests | changelog |
|---|---|---|---|---|---|---|---|
| terse | The house style. Lede first, positive form, one claim to a sentence | [pr](terse/pr.md) | [commit](terse/commit.md) | [docs](terse/docs.md) | [comments](terse/comments.md) | [tests](terse/tests.md) | [changelog](terse/changelog.md) |
| agents | For a reader that is a model. Exact terms, and a reason and a check beside each instruction | [pr](agents/pr.md) | [commit](agents/commit.md) | [docs](agents/docs.md) | | | |
| teacher | Sin and obedience side by side, and one sentence for the shape of the trap | [pr](teacher/pr.md) | [commit](teacher/commit.md) | [docs](teacher/docs.md) | [comments](teacher/comments.md) | | |
| clerk | Each layer adds information, or goes. The deletion pass runs sentence by sentence | [pr](clerk/pr.md) | [commit](clerk/commit.md) | [docs](clerk/docs.md) | [comments](clerk/comments.md) | | |
| auditor | Each claim names the check that holds it: lint, CI or review | [pr](auditor/pr.md) | [commit](auditor/commit.md) | [docs](auditor/docs.md) | [comments](auditor/comments.md) | | |
| engineer | Command, reason, obedience, sin. Hardest on history and on plans | [pr](engineer/pr.md) | [commit](engineer/commit.md) | [docs](engineer/docs.md) | [comments](engineer/comments.md) | | |
| stylist | Voice first. A copy is a future lie, and length is a cost that someone pays | [pr](stylist/pr.md) | [commit](stylist/commit.md) | [docs](stylist/docs.md) | [comments](stylist/comments.md) | | |
| minimalist | Only what the diff cannot hold. Each file is the length control for its artifact | [pr](minimalist/pr.md) | [commit](minimalist/commit.md) | [docs](minimalist/docs.md) | [comments](minimalist/comments.md) | | |

Use `terse` for a human reader, and `agents` for a model or for text that no
human reads. The other six each take the stance of one draft of
[The Elements of Documentation](../skills/elements-of-documentation/bundle/the-elements-of-documentation.md).
They are alternatives, and each says where it departs from `terse`.

## Motivation, then style, then artifact

A writer makes three choices, in this order.

1. **The motivation gives the content.** Name the one motivation of the change,
   by [one-motivation-per-change](../rules/one-motivation-per-change.md). Its
   rule is one of [the rules of type motivation](../rules/README.md#motivation).
   It says what the message may hold: its mark, the delta, the evidence, who
   must act, and whether a changelog entry is owed. Each slot is optional, and
   the rule gives its budget. The motivation shows as its mark, by
   [mark-the-motivation](../rules/mark-the-motivation.md), and no prose about it enters a title.
2. **The style gives the voice.** It decides how that content reads: a list or
   sentences, labels or blocks of code, one line or a paragraph.
3. **The artifact gives the container.** The file `<style>/<artifact>.md` gives
   the form. The content fills its slots. In a PR or a commit, the marks lead,
   and the change follows in one of the three forms of [body-opens-with-the-change](../rules/body-opens-with-the-change.md).
   The delta sits where [state-the-delta](../rules/state-the-delta.md) puts it.
   The title names the operation of the diff, by [name-the-operation](../rules/name-the-operation.md).

A change with two motivations is two changes. Each makes the three choices on
its own.

### The style for each motivation

Every style carries every motivation, and `terse` is the default for a human
reader. `agents` serves a model, whatever the motivation. Where the choice is
open, this table names the style whose own form already holds what the
motivation asks.

| Motivation | Style | Why it serves |
|---|---|---|
| [break-old-beside-new](../rules/break-old-beside-new.md) | teacher | It [shows the old call beside the new, each as run](teacher/pr.md#where-it-departs). A user matches the pair against her own code |
| [feature-need-then-usage](../rules/feature-need-then-usage.md) | terse | Its [usage block](terse/pr.md#the-form) is the mark of a feature: the call, with the output that a run printed. Its list names the rest of what the change adds |
| [fix-before-and-after](../rules/fix-before-and-after.md) | teacher | Sin beside obedience: its [Before block](teacher/pr.md#the-form) holds "the wrong result it gave, as run", and its fix "the invariant that holds after it" |
| [follow-upstream](../rules/follow-upstream.md) | minimalist | It writes [only what the diff cannot hold](minimalist/commit.md#the-form). When the pin is the whole change, the mark, `Depends on`, is the whole body. Else the opening names `package@version`, and what this repository takes from it |
| [foundation-consequence-first](../rules/foundation-consequence-first.md) | auditor | It weighs a body ["by the consequence of the diff, never by its size"](auditor/commit.md#the-form), and gives a one-character change to a bound its sentence |
| [harden-name-the-failure-class](../rules/harden-name-the-failure-class.md) | auditor | `Held by CI` names the test that holds the invariant. `Not verified:` lists what was not run, ["never a guess at what is weak"](auditor/pr.md#where-it-departs) |
| [measure-with-numbers](../rules/measure-with-numbers.md) | auditor | [Each claim names its instrument](auditor/pr.md#the-form), and the method is the instrument of a number. `Not verified:` names the load that did not run |
| [refactor-no-behavior-change](../rules/refactor-no-behavior-change.md) | clerk | Its form gives [a change of structure alone its mark](clerk/commit.md#the-form), "No behavior change.", and its deletion pass strikes each moved name |
| [remove-with-evidence](../rules/remove-with-evidence.md) | engineer | It removes what it deprecated, in [the version the notice named](engineer/docs.md#where-it-departs): "announce, date, remove". The warning that came first is the evidence |
| [revert-what-and-why](../rules/revert-what-and-why.md) | engineer | It makes the commit ["where the past lives"](engineer/commit.md#where-it-departs). A revert is all past: the change it undoes, and a fault that a reader with no context believes |
| [shift-describe-the-new-system](../rules/shift-describe-the-new-system.md) | stylist | It states ["the change, its reason and its price in plain sentences"](stylist/pr.md), and its ledger names who pays. A shift owes the reason, the cost and who must act |
| [tooling-for-the-contributor](../rules/tooling-for-the-contributor.md) | minimalist | [Each sentence answers a question the diff leaves open](minimalist/pr.md#the-test). A diff to CI leaves one: what the contributor runs now |

## The form of a style guide

Each file has the same sections, in this order:

1. **The reader.** Who reads the artifact, and what they hold already.
2. **The form.** The skeleton that a writer fills in. A PR or a commit form
   keeps the order of [lede-first](../rules/lede-first.md): the marks, the
   change, the list, the delta, the further points, usage, the trailers. Each
   part after the change is marked optional.
3. **The rules it applies.** A link to each rule, and what it asks of this
   artifact.
4. **Where it departs.** Where the style weighs a rule differently, and why.
5. **Worked example.** A `Wrong:` and a `Right:`, invented, in the voice of the
   style.
6. **The test.** A short checklist that a reviewer or a judge runs on a draft.

A style guide links to a rule, and does not restate it. A rule changes in one
place, and every style that applies it follows.

## Settings

A style leaves some choices to the repository. Each such choice is a setting,
and the style gives its default.

| Setting | Default | What it sets |
|---|---|---|
| `wrap` | [72 columns](https://chris.beams.io/git-commit#wrap-72) | The width of a PR body and of a commit body. The forge puts a PR body into its commit as written, and wraps nothing, by [squash-joins-the-targets](../rules/squash-joins-the-targets.md). A PR body wraps at this width for that reason, and reads at it in `git log` |
