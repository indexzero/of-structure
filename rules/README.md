# Rules

Each rule is one file, with one test that decides it. A rule has a `type`, and the contexts that it `applies-to`. A [style](../style/README.md) composes rules into a form for one artifact, and links to each rule that it applies.

## Motivation

What the change is for. Each decides what its message holds: the topic sentence, the delta, the evidence, and whether a changelog entry is owed.

| Rule | What it asks | Applies to |
|---|---|---|
| [break-old-beside-new](break-old-beside-new.md) | A change to a contract puts the old form beside the new. | pr, commit, changelog |
| [feature-need-then-usage](feature-need-then-usage.md) | A new capability states the need, what a caller could not do, and then shows the call that does it. | pr, commit, changelog |
| [fix-before-and-after](fix-before-and-after.md) | A fix states the symptom as a user met it, and the invariant that holds after the change. | pr, commit, changelog |
| [follow-upstream](follow-upstream.md) | A change that follows a dependency says what changed upstream. | pr, commit, changelog |
| [foundation-consequence-first](foundation-consequence-first.md) | A small change with a wide consequence names the consequence in its title and its topic sentence. | pr, commit, changelog |
| [harden-name-the-failure-class](harden-name-the-failure-class.md) | A hardening enforces an invariant before any failure is seen. | pr, commit, changelog |
| [measure-with-numbers](measure-with-numbers.md) | A change of performance or resource use gives the numbers before and after, and how they were measured. | pr, commit, changelog |
| [refactor-no-behavior-change](refactor-no-behavior-change.md) | An internal change claims "No behavior change." where the diff can prove it false. | pr, commit |
| [remove-with-evidence](remove-with-evidence.md) | A deletion or a deprecation says what goes, the evidence that nothing needs it, and what replaces it. | pr, commit, changelog |
| [revert-what-and-why](revert-what-and-why.md) | A revert names the change it undoes, and says why it undoes it. | pr, commit, changelog |
| [shift-describe-the-new-system](shift-describe-the-new-system.md) | A large, intended change of behavior describes the system as it works after the change. | pr, commit, changelog |
| [tooling-for-the-contributor](tooling-for-the-contributor.md) | A change to CI, the build, packaging or the release is written for the contributor and the releaser. | pr, commit |

## Structure

The order and the shape of a text.

| Rule | What it asks | Applies to |
|---|---|---|
| [changelog-for-the-operator](changelog-for-the-operator.md) | A changelog tells a user who upgrades what changed in their world, and what they must do. | changelog, pr, commit, docs |
| [conclusion-not-afternoon](conclusion-not-afternoon.md) | Write complete sentences, in order of importance: the finding first, then why it is right. | commit, pr, comment, docs |
| [deprecation-notice](deprecation-notice.md) | A deprecation notice says what stops working, when it stops, the replacement, and the way out. | docs, comment, changelog, pr |
| [first-sentence-identity](first-sentence-identity.md) | Open a document with what the thing does and the property that sets it apart. | docs, comment |
| [five-questions](five-questions.md) | A reference answers the five questions a reader arrives with, in the order she asks them. | docs |
| [keep-the-bugs-section](keep-the-bugs-section.md) | A reference lists its known deficiencies plainly, dated where it can, and only those its author would bet on. | docs, pr, comment |
| [lede-first](lede-first.md) | Say what the change does in its title and topic sentence, then as a list when it does several things. | pr, docs |
| [one-document-one-reader](one-document-one-reader.md) | Serve one reader in a document, name her in the first sentence, and route the other away by a link. | docs, changelog |
| [one-motivation-per-change](one-motivation-per-change.md) | A change has one motivation: a fix, a feature, a refactor, or another of the rules of type motivation. | pr, commit |
| [paragraph-is-the-unit](paragraph-is-the-unit.md) | One paragraph to each point, and each paragraph opens with the sentence that states its point. | pr, commit, docs |
| [problem-before-solution](problem-before-solution.md) | After its topic sentence, a commit body states the problem, as a fact that a stranger believes. | commit |
| [state-the-delta](state-the-delta.md) | When a change alters what a reader relies on, state the before and the after once, as a contrast. | pr, commit, changelog |
| [subject-address-claim](subject-address-claim.md) | A commit subject is an address, a colon and one claim. | commit, pr |
| [title-path-covers-the-diff](title-path-covers-the-diff.md) | A path at the start of a commit or PR title promises that every changed file is under it. | commit, pr |
| [topic-sentence](topic-sentence.md) | The first sentence after a title sets up the change: who acts, what it does, and its point. | pr, commit, docs |
| [trailers-exactly-spelled](trailers-exactly-spelled.md) | A message ends with the lines that machines read, one to a line, in the dialect that each machine parses. | commit, pr |

## Content

What a text holds, and what it leaves to the diff or the code.

| Rule | What it asks | Applies to |
|---|---|---|
| [address-posterity](address-posterity.md) | A commit message is read for years after its review ends. | commit, pr, comment |
| [comment-what-code-cannot-say](comment-what-code-cannot-say.md) | A comment says what the code cannot: intent, invariant, or why the simpler way fails. | comment, tests |
| [complete-example](complete-example.md) | A document leads with an example that runs as pasted on a clean machine, and shows its output. | docs, tests |
| [effect-not-mechanism](effect-not-mechanism.md) | A subject states the behavior a reader may rely on, not the means that the diff shows. | commit, pr, changelog |
| [falsifiable-subject](falsifiable-subject.md) | A subject makes a claim that its diff could prove false. | commit, pr |
| [no-justify-unused](no-justify-unused.md) | Never write a comment that justifies why an unused artifact exists — that comment is the finding that it should be deleted. |  |
| [no-notes-for-readers-who-do-not-exist](no-notes-for-readers-who-do-not-exist.md) | Before release, write no migration notes, compatibility warnings or lists of follow-up work. | pr, commit, docs |
| [no-unnecessary-labels](no-unnecessary-labels.md) | A label such as Q7 or M3 is a link written by hand. | docs |
| [nothing-the-diff-holds](nothing-the-diff-holds.md) | Leave out of a description what a reader can get from the diff: limits, counts, which files or tests changed. | pr, commit, comment |
| [prose-at-the-interface](prose-at-the-interface.md) | Spend comments on the declaration, where callers read them: what a caller may rely on and must guarantee. | comment, docs |
| [record-what-evaporates](record-what-evaporates.md) | A commit body records what the diff cannot hold and its author will forget: the why, the alternatives refused, the costs accepted. | commit, pr |
| [sign-the-cliffs](sign-the-cliffs.md) | Comment only the fact a maintainer would never guess, at the line it governs. | comment |
| [usage-not-implementation](usage-not-implementation.md) | A snippet shows what a caller writes and what comes back, and it was run. | pr, commit, docs |

## Prose

How a sentence reads.

| Rule | What it asks | Applies to |
|---|---|---|
| [author-in-the-background](author-in-the-background.md) | The record shows the change, not the temper of the people who made it. | commit, pr, comment, docs, changelog |
| [earn-the-aphorism](earn-the-aphorism.md) | Default to the plain explanation. | pr, commit, comment, docs |
| [imperative-subject](imperative-subject.md) | The claim of a subject is in the imperative: fix, add, accept. | commit, pr |
| [no-false-inversion](no-false-inversion.md) | State the claim, and do not stage it behind the denial of a claim nobody made. | docs, pr, commit, comment, changelog |
| [no-flogged-metaphor](no-flogged-metaphor.md) | Use the plain word. | docs, pr, commit, comment |
| [no-foil-first](no-foil-first.md) | Introduce a thing by what it is. | docs, pr |
| [no-hedge](no-hedge.md) | State what you checked as a fact, and what you did not check as a plain limit. | pr, commit, comment, docs, changelog |
| [one-claim-one-sentence](one-claim-one-sentence.md) | Each sentence makes one plain statement. | pr, commit, comment, docs |
| [one-concept-one-word](one-concept-one-word.md) | Give each concept one word, and use that word every time. | docs, pr, commit, comment, changelog, tests |
| [say-what-it-does](say-what-it-does.md) | State the behavior in positive form with an active verb. | pr, comment, docs |

## Placement

Where a fact lives, and how other text points to it.

| Rule | What it asks | Applies to |
|---|---|---|
| [docs-in-the-same-change](docs-in-the-same-change.md) | A change to behavior changes its documentation in the same commit, under the same review. | pr, commit, docs, comment, tests, changelog |
| [link-the-phrase](link-the-phrase.md) | A citation is a link on the words it supports. | docs, pr |
| [no-document-for-what-the-code-records](no-document-for-what-the-code-records.md) | Do not write a document for something already built and documented where it lives. | docs |
| [one-fact-one-home](one-fact-one-home.md) | State each fact once, in the most checkable place, and let every other mention point at it. | docs, comment, pr, commit, tests |
| [tests-by-subject](tests-by-subject.md) | A test lives in the file of the thing it tests. | tests |
| [update-stale-code-refs](update-stale-code-refs.md) | A note about other code records that code at one named commit. | docs, comment |

## Privacy

What stays out of a public artifact.

| Rule | What it asks | Applies to |
|---|---|---|
| [only-public-is-public](only-public-is-public.md) | Everything about a private repository is private, not only its code: its name, its PRs, its paths and its data. | docs, pr, commit, comment |
