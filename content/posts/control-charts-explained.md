---
title: Control charts, explained in five minutes
date: 2026-11-18
excerpt: What an X̄–R chart actually tells you, why its limits aren’t specification limits, and the two mistakes everyone makes first.
tags: [statistics, quality, systems]
---

A control chart answers one question: *is this process behaving the way it
usually behaves?* Not “is it good” -- only “is it the same.” It is the simplest
tool I know for listening to a system before trying to change it.

## The pieces

- **Centre line** -- the process mean, estimated from historical data.
- **Control limits** -- typically three standard deviations either side.
- **Points** -- one per subgroup, say five parts measured each hour.

If the points stay inside the limits with no obvious pattern, the process is
*in statistical control*: the variation you see is the ordinary, built-in
kind that Shewhart called *common cause*.[^shewhart]

## Mistake one: confusing control limits with specification limits

Specification limits come from the customer: the shaft must be 10.00 mm,
plus or minus 0.05. Control limits come from the process itself. A process
can be perfectly in control and still produce scrap; it is just
*consistently* bad. Those are different problems with different fixes.

## Mistake two: reacting to every point

Points near, but inside, the limits are not signals. Adjusting a process in
response to ordinary variation -- *tampering* -- makes it worse. Deming put it
plainly:

> If you can’t describe what you are doing as a process, you don’t know what
> you’re doing.

His funnel experiment shows the same thing physically: every well-meant
correction adds variance. Feedback with the wrong gain is worse than no
feedback at all.

* * *

## What counts as a signal

The Western Electric rules flag, among others:

1. One point beyond 3σ.
2. Two of three consecutive points beyond 2σ on the same side.
3. Eight consecutive points on the same side of the centre line.

Each rule trades sensitivity for false alarms. Start with the first; add the
others once you know why you need them.

[^shewhart]: Walter Shewhart, *Economic Control of Quality of Manufactured
    Product*, 1931. Deming later renamed the idea, but the distinction --
    common cause versus special cause -- is Shewhart’s.
