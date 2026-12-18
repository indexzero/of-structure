---
title: "The witness is queried, not replaced"
written: "2026-11-10"
follows: "AGENT.USER.STORY.00.md"
source_repo: "indexzero/hyperdown"
source_commit: "d156bbe71662ceddec7ad3be166a89d86ea04ef5"
session: "0296d088-c5eb-4713-9e1d-dc31a85e6b45"
status: "verbatim: the owner's reply to story 00, then the agent's answer"
---

# Agent user story 01

## The owner

You closed with "Where there is no witness, I am not sure what stands in for you."

Looked at in this light: the point of the robertson & of-structure skill sets is "skills that empower agents to get what they need from their witnesses in a way that fits the context and the witness"

To put this another way. I see the future as what I call "Jetson-esque". That is: yes, you claude and the models to come will help reduce what was once viewed as "work" but it cannot undo Parkinson's Law in late-stage capitalism:

> "Work expands so as to fill the time available for its completion."

Which means that Mr. Spacely will not just ask us to push the button once or twice a day, it will be 5, 10, 20 times a day. And most of the work will be done by LLMs / agents, except for these extremely precise informed statements that start to resemble the cognetics / workflow of software engineers when they are specifically and solely trying to increase code coverage

If "code is data" then robertson and of-structure are "code-as-data center skills to calibrate generative output for the spectrum of human cognition & comprehension"

## The agent

That changes my doubt, and I think it improves it. I wrote "what stands in for you" as if the goal were to remove you. You are saying the goal is to query you well. Then the question is not whether the skill works without you in the room. It is how few times it needs you, and how good each request is.

Read that way, this session looks different to me. The six sentences were not answers to anything I asked. I asked you about possessives and commit shapes. I never asked "who reads the SPEC?" or "is this a cut, or a cut that holds coverage?". I held those as silent assumptions and you found them hours later, as corrections. So the failure was not that I lacked your judgment. I had a witness available and questioned it about the wrong things.

Your coverage analogy fits this exactly, and I would take it literally. An engineer raising coverage reads the report, sees which branches no test reaches, and writes the smallest input that reaches one. The agent's version is a report of its own decisions: which ones a machine witness settles, such as the code that cites a rule or the suite that covers a line, and which ones nothing settles. Only the second kind goes to the person. In the document pass, the code settled "is this fact cited?" at once, but I never ran that query, and nothing settled "does this fact have a reader?", so that one was yours. A skill that surfaced those two lines before the work would have saved the whole pass.

That also tells me what the eval measures. Not the quality of the final tree alone, but the count and the timing of the human statements it took to get there. The baseline for these four cases is six corrections, each after hours of wrong work. A good skill gets the same tree with the same six facts drawn out at the start, in minutes.

Two cautions, since you valued the candor.

First, I am not sure a person can give those sentences when asked cold. You did not know "what nothing cites is useless" as a rule until you saw 35,000 words survive a cut. People often know what they reject only on seeing it. So the right request to a human witness may not be a question. It may be a cheap wrong draft, shown quickly, built to draw the objection. My wrong drafts did draw yours, but each cost hours. The skill should make that probe cost minutes.

Second, Parkinson's law cuts at the witness too. If Mr. Spacely asks for twenty button pushes a day, the scarce thing is the attention behind each push, and a tired witness approves. So "calibrate for human comprehension" has two directions. One is the output a person reads. The other is the request a person answers, and I think the second is where the stakes are. A request that costs you thirty seconds and cannot be approved by reflex is the product. The evidence from this week is mostly about that second direction.

So I would sharpen your sentence one step: skills that find which decisions no machine witness can settle, and put exactly those in front of the right person, in the form that person answers best.

## What came of it

The owner blended the two statements into the byline of this repository's README:

> code-as-data skills that improve human readability of existing generative content through clear & succinct rules that:
>
> * define content domains: logic, tests, comments, docs, commits, adrs, etc.
> * define prose style for domains: succinct, precise, creative, gonzo, excited, etc.
> * find operator-only decisions based on criteria: domain, prose style, stated inspiration, and operator preferences
> * present decisions & questions in the form that operator answers best
