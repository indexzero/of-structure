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

## The form of a style guide

Each file has the same sections, in this order:

1. **The reader.** Who reads the artifact, and what they hold already.
2. **The form.** The skeleton that a writer fills in.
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
| `wrap` | [72 columns](https://chris.beams.io/git-commit#wrap-72) | The width of a PR body and of a commit body. A body that lands as a commit on the main branch reads at that width in `git log` |
