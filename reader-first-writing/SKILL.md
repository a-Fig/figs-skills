---
name: reader-first-writing
description: How to write and lay out the words a human reads on a page, especially words that sit beside a drawing or animation, in explainers, scrollytelling, landing pages, docs, READMEs, captions, labels and UI text. Use it whenever you write or revise reader-facing prose, even if the user only asks for "copy", "text", "a page" or "an explainer". Your default draft is too long, too clipped and written for yourself; this skill gets it to the version a demanding reader accepts.
---

# Reader-first writing

Every rule below comes from a real correction, made while writing an explainer page that animates a system
architecture. The first draft had 743 words. The version the reader accepted had 318 and explained more. Expect the
same distance between your first draft and a good one.

## Who you write for

Peers: CS students, software engineers, people who build with coding agents. They are not children, so don't
define what they know or coach them ("watch what happens"). They are not you either. They have never seen your
system, and they won't read every word you write. Read each line as one of them would: what does it give me, and
what does it ask me to already know?

## Words

1. **No narration.** Cut any line that tells readers what the page is, what they can see, or what they're about
   to learn. The test is whether a reader would miss the line, or look for it, if it were gone.
   *Cut:* "This page is one drawing. Every part in it is there because something broke without it."
2. **Cut a third, then cut clauses.** After your draft, cut about 30% of the words; nothing will be lost. Then
   check every clause for whether it carries anything. Cut clauses that state what is already implied.
   *Before:* "An MCP server only acts when its agent calls a tool, and T3 restarts it on every interrupt. It can't wait
   for a reply." *After:* "An MCP server only acts when its agent calls a tool, so it can't wait for a reply."
   *Before:* "...starts a new turn in the agent's conversation, with nobody typing." The last clause went: it is implied.
3. **Add the smallest context that works.** A big "15" in a drawing needed a unit, not a sentence. "15 s" was the
   whole fix. If one letter is enough, add one letter.
4. **When you do write, write full sentences.** No compressed fragments.
   *Before:* "Question to answer, nobody typing: 15 s in one measurement, about 19 s in another."
   *After:* "A question and its answer took 15 seconds."
5. **Plain technical English, repeated.** Use common words. Use the same noun for the same thing every time
   (MCP server, daemon, ref, push, poll), even if it feels repetitive. Avoid metaphors ("the race comes back one
   level up") and showy phrasing ("framed as a teammate's").
6. **State the premise first, then follow one thing.** Give the one fact everything rests on before anything
   that depends on it ("Murmur messages are git commits on GitHub."). Then follow a single thing, like one message,
   with each step creating the problem the next step solves.
7. **Skippable definitions.** When a term some readers won't know first appears, add one quiet line below the
   lines it belongs to, in smaller, lighter type: "A daemon is a small program that keeps running in the
   background." Readers who know it skip it; readers who don't are no longer lost.

## Layout

- **One sentence per line, one to three lines per step.** At four or more lines it looks like a paragraph and
  feels like a chore. Shorten sentences until each fits on one line at laptop width.
- **Don't box the text in.** A narrow fixed column forces wrapping. Let a line run into the empty space beside it.
- **No cards of heading plus small paragraph.** The sentence is the content. A heading that only labels the next
  paragraph is noise.
- **Words arrive with the picture.** In a scrolled or animated piece, each sentence appears when the drawing
  shows its subject and leaves when that step ends. Text that describes what isn't drawn yet confuses readers.
- **Hide only what's behind the words.** If text needs a solid background to stay readable over a drawing, put it
  behind each line of text. Never use a full-width band or a box that cuts off the animation where there is no text.
- **Every number carries its unit.**
- **Cut controls that duplicate the browser.** A "jump to the end" link is useless: people know how to scroll.
  Make the controls you keep well made. A back link should be a proper, smooth button, not bare underlined text.
- **Diagrams follow one rule.** Lines either connect to each other or plug into a box's edge. Don't mix lines
  that stop at the edge with lines that run through the box.

## Process

1. Draft, then go through the checklist below sentence by sentence.
2. Look at it the way the reader will. Screenshot every step at desktop size, at about 1100 px wide and on a
   phone, and read the words in place, not in the source.
3. When you are corrected once, find the same pattern everywhere else in the piece and fix it there too.
   After "with nobody typing" was cut from one line, "and nobody typed" had to go from the ending as well.

## Checklist

- [ ] Would a reader miss this line? If not, cut it.
- [ ] Is anything here implied, decorative or a second way of saying the same thing? Cut it.
- [ ] Is every sentence complete, plain, and using the same word for the same thing?
- [ ] Is the context added only where needed, at the smallest size that works (a unit, one quiet line)?
- [ ] One sentence per line, at most three lines per step?
- [ ] Does the text appear with what it describes, never ahead of it?
- [ ] Does any mask or panel hide drawing where there is no text?
- [ ] Does every number have a unit?
