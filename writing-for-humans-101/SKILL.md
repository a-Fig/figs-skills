---
name: writing-for-humans-101
description: A way of writing for humans, who will not read every word. It covers what to say, how much, in what words, and where and when the words appear on the page. Use it whenever you write or revise anything a person reads, such as explainers, scrollytelling, landing pages, docs, READMEs, captions, labels or UI text, and above all when words sit beside a drawing or animation. Use it even if the user only asks for "copy", "text", "a page" or "an explainer". Don't use it for writing that only models read (prompts, subagent briefs, skills); the skill says how that differs. Your first draft is usually too long, too clipped and written for yourself; this skill closes that gap.
---

# Writing for humans 101

## The idea

This is about human readers. A person pays for every word with attention, and they have little of it. They skim, glance, and decide in a few
seconds whether to keep going. Writing for them is choosing which few things they will read, when they will read
them, and how they will meet them on the page. Everything else is a cost you hand them.

That makes writing an act of empathy more than of knowledge. You know the system; the reader doesn't. You will want
to explain everything you know, in the order you learned it, in the words you think in. Meet them where they are
instead. Ask what this line gives them and what it expects them to already know.

A few things follow from that:

- **Say things; don't narrate them.** Narration describes the page ("this page shows...", "below you'll see...").
  It is the writer talking to themselves. A reader would not miss it if it were gone, and that is the test for
  every line.
- **Less is more.** You can almost always cut a third of your words and lose no understanding. You often gain
  some, because the words that remain get read.
- **Fix missing context at its smallest size.** If a number lacks a unit, add the unit, not a sentence. Each
  explanation you add is another thing to read.
- **Plain is respectful, not simple.** Write for peers in common words, and use the same word for the same thing
  every time. Varying your words for style makes the reader wonder whether there are two things. Metaphor makes
  them translate. Clipped fragments make them reconstruct the sentence you skipped.
- **Form is part of the writing.** How long a line is, where it sits and when it appears decide whether it gets
  read. A paragraph looks like work. One line looks like a thought.
- **Your first draft is not the piece.** Expect the distance to the good version to be large, and expect to find
  it by looking at the result the way a reader will.

### Not every reader is human

Some writing is read by models: prompts, briefs for subagents, skills like this one, CLAUDE.md files. A model
reads every word, doesn't get tired, and can't ask what you meant. It needs things a person would find tiresome:
the reasons behind a rule, the edge cases, the context you left out, and examples. That's why this skill explains
itself at a length you would never put on a page for people.

So decide who the reader is before you write. For people, cut until only what they will read is left. For a
model, put in everything it needs to act well, and cut only what is noise. When one piece of writing serves both,
like a README that an agent will also follow, write the top for the person and put what the agent needs below
it, or link to it.

## A story: the daemon page

These ideas were learned the hard way, on a scroll-driven page that explains how a background process (the
Murmur daemon) carries messages between coding agents as git commits. The drawing was strong from the start. The
words were not, and fixing them took about a dozen corrections. Each one was a principle above, missed.

**The hero line.** Under the title sat "This page is one drawing. Every part in it is there because something broke
without it." It felt like a thesis. It was narration: it described the page instead of saying anything, and no
reader would have missed it. It went. So did a "The finished drawing" jump link beside it ("humans know how to
scroll"). The link back to the home page stayed, and was rebuilt as a proper button, because a control worth
keeping is worth making well.

**The story.** Each step was a card with a heading and a paragraph of about 40 words. The headings only labelled
the paragraph. The paragraphs packed in jargon, asides and a metaphor ("the race comes back one level up"). The
premise everything rested on, that messages are git commits on GitHub, was never stated. The rewrite stated the
premise first, then followed one message through the system. It used plain sentences and the same few nouns
throughout (MCP server, daemon, ref, push, poll), and each step set up the problem the next step solved. The
word count went from 515 to 339, and nothing was lost.

**The number.** The finale showed a big "15" with no unit, and under it: "Question to answer, nobody typing: 15 s
in one measurement, about 19 s in another." The first instinct was to explain the clock in a sentence. The
correction was smaller: the clock needed "s", nothing more. The line under it became one full sentence: "A
question and its answer took 15 seconds."

**The timing.** One passage covered two steps of the animation, so it talked about "two sessions" while only one
was drawn. Each sentence now appears when the drawing shows its subject and fades out when that step ends. Words
that run ahead of the picture describe something the reader can't see yet.

**The shape.** Passages of three or more lines still read like paragraphs. So each sentence got its own line, at
most three lines per step. The text had been boxed into a 340 px column for no good reason, and freed, it ran into
the empty space beside it. A blue band added to keep it readable cut off the animation wherever there was no
text. The fix was to hide only what sat behind each line of words.

**The clauses.** Even short sentences carried passengers. "An MCP server only acts when its agent calls a tool, and
T3 restarts it on every interrupt. It can't wait for a reply." lost its middle clause, because the reader gained
nothing from it. "...starts a new turn in the agent's conversation, with nobody typing" lost "with nobody typing",
because it was implied. Once that pattern was named, it came out of the ending too.

**The definition.** Some readers won't know what a daemon is. Explaining it inline would slow down everyone who
does. So one quiet line went below the sentence that introduces it, in smaller, lighter type: "A daemon is a small
program that keeps running in the background." Readers who know skip it, and the rest aren't lost.

**The drawing.** Lines met the daemon box in two ways: some stopped at its edge, others ran through it. The rule
applies to pictures too. Pick one way and use it everywhere.

The page ended at 318 words, down from 743, and it explained more.

## Applying it anywhere

- **Draft, then cut a third.** Then go through clause by clause and remove whatever is implied, decorative, or a
  second way of saying the same thing.
- **Read it where the reader reads it.** Check the rendered page at desktop size, at about 1100 px wide and on a
  phone, at every step of any animation, not the source.
- **When you are corrected once, look for the same pattern everywhere** and fix it there too.
- **The same holds outside explainers.** A README opens with what the thing is, not with what the README contains.
  A doc section answers its question in its first sentence. A UI label is the noun the user would say.

## Checklist

- [ ] Would a reader miss this line? If not, cut it.
- [ ] Is anything implied, decorative or said twice? Cut it.
- [ ] Is every sentence complete and plain, with the same word for the same thing?
- [ ] Is missing context added at its smallest size: a unit, or one quiet line?
- [ ] Does the premise come before anything that depends on it?
- [ ] One sentence per line, at most three lines at a time, with no needless width limit?
- [ ] Do the words appear with what they describe, never ahead of it?
- [ ] Does anything hide or crowd the picture where there are no words?
- [ ] Does every number have a unit?
- [ ] Is every control you kept needed, and well made?
