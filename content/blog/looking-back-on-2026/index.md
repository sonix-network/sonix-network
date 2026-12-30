+++
title = "SONIX – Looking back on 2026"
date = 2026-12-30T18:00:00+01:00
author = "SONIX Team"
tags = ["Year in review"]
description = "Stockholm passed 10 Tbit/s of connected capacity. And what is it about the second Tuesday of the month?"
banner_alt = "Gold SONIX wordmark and “Looking back on 2026” above strands of light against a midnight blue sky."
+++

Just in time for Christmas, [SONIX Stockholm](https://www.peeringdb.com/ix/3607) passed **10 Tbit/s of connected capacity**.

We added 3.5 Tbit/s in Stockholm this year alone. For a bit of perspective, that’s more than we had in all of Stockholm two years ago.

On April 1, we did the maths on a [500% increase in our monthly port fee](/blog/monthly-fee-adjustment/). The new price would be **[0 SEK per month](/faq/#how-much-does-a-port-cost)**. That price still stands.

In [our 2024 review](/blog/growing-all-across-sweden/#the-recap), we celebrated connecting our first 400G member. In [2025](/blog/looking-back-on-2025/#the-recap), we wrote that five ports might put us first in the world for free 400G peering. So we checked again.

On December 30, [peering.exposed](https://peering.exposed/) listed 30 monthly prices for a 400G port. The median was about **€2,700**. Just three exchanges listed **€0**, and SONIX Stockholm was the only one in the Nordics.

According to the three exchanges’ public IX-F member lists, [SONIX Stockholm](https://ixreport.com/ix/3607/#fees) led with **eight active 400G peering ports**, up **60%** in a year. [Frys-IX](https://ixreport.com/ix/3512/#fees) had **six** and [GigaPIX](https://ixreport.com/ix/72/#fees) had **one**.

## The recap

At the end of 2025, we were taking sign-ups for our next point of presence at [Obenet Riverlake](https://www.peeringdb.com/fac/16189) in Älvsjö. Today, **16 networks** peer there, with **2.72 Tbit/s** of connected capacity between them.

- **Blu Networks** ([AS203909](https://www.peeringdb.com/asn/203909)) became our first member to use **200G peering ports**. They now have two at Riverlake, giving them **400 Gbit/s** in total.
- **15 members** have more than **100 Gbit/s** of combined peering capacity across our three cities. Three of them exceed **400 Gbit/s**.
- **14 networks** on our current [member list](/members/) joined us in 2026.
- On December 8, incoming traffic on our peering ports averaged **382.6 Gbit/s** over a full hour.

Our traffic figures run through **December 30 at 22:00 Stockholm time** (21:00 UTC). There’s still time for someone to make us redraw the graphs.

## Growth across Sweden

In Stockholm, the number of networks registered at the exchange in PeeringDB grew from **73 to 87**, up 19%. Their combined port capacity rose from **6.59 to 10.09 Tbit/s**, an increase of 53%.

{{< chart src="stockholm.png" alt="Stockholm grew from five registered networks in 2021 to 87 in December 2026. Capacity rose from 6.59 to 10.09 Tbit/s during 2026." caption="Stockholm’s registered networks and connected capacity since 2021." >}}

[Gothenburg](https://www.peeringdb.com/ix/3745) finished the period where it started, with seven networks and 370 Gbit/s. [Malmö](https://www.peeringdb.com/ix/4292) went from eight networks and 440 Gbit/s to seven networks and 430 Gbit/s.

{{< chart src="regions.png" alt="Gothenburg held steady at 370 Gbit/s and seven networks in 2026. Malmö ended the period with seven networks and 430 Gbit/s." caption="Gothenburg and Malmö over the past four years." >}}

We used Internet Society Pulse’s monthly snapshots for [Stockholm](https://pulse.internetsociety.org/en/ixp-tracker/ixp/1019/), [Gothenburg](https://pulse.internetsociety.org/en/ixp-tracker/ixp/1064/) and [Malmö](https://pulse.internetsociety.org/en/ixp-tracker/ixp/1305/) and took a fresh reading from PeeringDB on December 30. These figures depend on networks keeping their registrations up to date.

How many networks does that make across Sweden? Some peer in more than one city. Counting each autonomous system number (ASN) once, our own [IXP Manager records](https://manager.sonix.network/api/v4/member-export/ixf/1.0) show **96 active peering networks**.

These members have at least 200 Gbit/s of combined peering capacity across Stockholm, Gothenburg and Malmö.

- **Over 400 Gbit/s** — Obenet, CoreWeave and FYX
- **400 Gbit/s** — Blu Networks, Edgevana, Hurricane Electric, Meta and r0cket.cloud
- **200 Gbit/s** — Baffin Bay Networks, ELASTX, GlobalConnect, Tele2 and Teleservice

How unusual is 200G? It wasn’t even on the menu in our version of IXP Manager. Our December 30 export lists Blu’s two ports as 100G each. For both the list above and the Riverlake total, we used their actual speeds of **2 × 200G**. We’ve got a patch ready to add the missing option.

## How does 10 Tbit/s compare?

On December 30, we counted **70 exchange listings worldwide** with more than 10 Tbit/s of registered capacity in PeeringDB. Only one was in the Nordics. [SONIX Stockholm](https://www.peeringdb.com/ix/3607) ranked **1st in the Nordics, 28th in Europe and 70th worldwide**.

{{< chart src="nordic-capacity.png" alt="The five largest Nordic listings by registered capacity were SONIX Stockholm at 10.09 Tbit/s, Netnod Stockholm GREEN at 9.38, Netnod Stockholm BLUE at 9.03, PITER-IX Helsinki at 5.84 and FICIX 2 Helsinki at 4.25." caption="With 87 registered networks, SONIX Stockholm ranked 4th in the Nordics and 69th in Europe by network count, and tied for 167th worldwide." >}}

## Welcome to SONIX!

We’ve launched the [SONIX blog](/blog/)! You can now browse [connection announcements](/blog/tags/connections/) and past year-end reviews from [LinkedIn](https://www.linkedin.com/company/sonix-network/) right here on our website. You can also [subscribe via RSS](/blog/index.xml).

Some familiar faces needed a bit more room this year. **Tele2** ([AS1257](https://www.peeringdb.com/asn/1257)) doubled its capacity to 200G by adding a second 100G port. **[Skhron](/blog/skhron-100g/)** ([AS215467](https://www.peeringdb.com/asn/215467)) upgraded to 100G and **[Hurricane Electric](/blog/hurricane-electric-400g/)** ([AS6939](https://www.peeringdb.com/asn/6939)) went from 100G to 400G.

Here are a few of the networks we welcomed in Stockholm this year.

- **Meta** ([AS32934](https://www.peeringdb.com/asn/32934)) joined with 400G.
- **[Embark Studios](https://www.embark-studios.com/)** ([AS58317](https://www.peeringdb.com/asn/58317)) joined with 100G. If you’ve played *THE FINALS* or *ARC Raiders*, you’ll know their work.
- **OVHcloud** ([AS16276](https://www.peeringdb.com/asn/16276)), **HostUp** ([AS214640](https://www.peeringdb.com/asn/214640)), **Veesp** ([AS42532](https://www.peeringdb.com/asn/42532)), **BeMyLink** ([AS62255](https://www.peeringdb.com/asn/62255)) and **NETCOIL** ([AS210483](https://www.peeringdb.com/asn/210483)) each connected at 100G.
- **ONEZEROTEL** ([AS218973](https://www.peeringdb.com/asn/218973)) joined with 40G and **Compute, Inc.** ([AS219070](https://www.peeringdb.com/asn/219070)) with 10G.
- **FYX** ([AS217723](https://www.peeringdb.com/asn/217723)) connected at Riverlake with **800 Gbit/s** of total capacity.

## The numbers

We measure peering traffic by adding up the bits arriving on member ports across all three exchanges. We count the traffic once, as it comes in.

On December 8 at 21:36, our one-hour rolling average reached **382.6 Gbit/s**. That’s **59% higher** than the 240 Gbit/s we reported last December.

{{< chart src="peering-traffic.png" alt="The two highest daily peaks from January 1 to June 21 were 366.0 Gbit/s on May 12 and 358.4 Gbit/s on April 14. From September 20 to December 30, they were 382.6 Gbit/s on December 8 and 354.8 Gbit/s on December 9." caption="The markers show the two highest daily peaks in each period. Across both periods, May 12 ranked second on peering ports at 366.0 Gbit/s." >}}

What happens if we include the links between our switches? A packet arriving at Riverlake and leaving at another site can pass through several switches along the way. We count it each time it enters a physical port. When several ports form a bundle, we leave out the bundle’s shared counter to avoid counting the same traffic twice.

On December 8 at 21:27:45, the rolling one-hour average across all our physical ports edged past **1 Tbit/s**, reaching **1,003.0 Gbit/s**.

The figure in [last year’s review](/blog/looking-back-on-2025/) included those shared counters. We went back to December 10, 2025 and recalculated the peak using physical ports alone. That gave us **470.5 Gbit/s**, putting this December’s peak **113% higher**.

{{< chart src="total-traffic.png" alt="The two highest daily peaks on physical ports from January 1 to June 21 were 812.5 Gbit/s on May 12 and 803.2 Gbit/s on April 14. From September 20 to December 30, they were 1,003.0 Gbit/s on December 8 and 973.7 Gbit/s on December 9." caption="Across all physical ports, including internal links, December 9 ranked second overall at 973.7 Gbit/s." >}}

{{< chart src="december-8.png" alt="On December 8, traffic across all physical ports peaked at 1,003.0 Gbit/s at 21:27:45. Peering traffic peaked at 382.6 Gbit/s at 21:36 Stockholm time." caption="The two peaks on December 8 were eight minutes and 15 seconds apart." >}}

## Apparently, the internet likes Tuesdays

When we ranked the days in those two periods by their highest one-hour average on peering ports, something about the top three caught our eye.

- **Tuesday, April 14** — 358.4 Gbit/s
- **Tuesday, May 12** — 366.0 Gbit/s
- **Tuesday, December 8** — 382.6 Gbit/s

All three fell on the **second Tuesday of the month**. If you look after Windows machines, you may already have [those Tuesdays marked in your calendar](https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle).

Did Patch Tuesday do it? The port counters can’t tell us. We’ll be watching on January 12.

We like Tuesdays too. Across our two GitHub boards, **74%** of this year’s ticket closures fell on a Tuesday. That one’s easier to explain. We meet every other Tuesday.

## What went through SONIX over Christmas?

How often did we beat last December’s **240 Gbit/s** peering record this December? **Every single day** from December 1 to 29. Even Christmas Eve, the quietest of those days, peaked at **254.5 Gbit/s**.

{{< chart src="december-peaks.png" alt="All 29 daily peering peaks exceeded the 2025 record of 240 Gbit/s. December 8 was highest at 382.6 Gbit/s and Christmas Eve lowest at 254.5 Gbit/s." caption="The highest rolling one-hour average on our peering ports for each full day in December so far, Stockholm time." >}}

From December 17 at 00:00 UTC to December 30 at 21:00 UTC, our sFlow collector recorded **287 million samples** of incoming traffic where we could identify a member at both ends.

After accounting for the sampling rate, that works out to an estimated **32.2 petabytes**. IPv6 accounted for **5.2%** of those bytes. Christmas Eve was the quietest full day in the sample, and we still saw an estimated **2.21 petabytes**.

{{< chart src="christmas.png" alt="Estimated traffic ranged from 2.21 to 2.51 petabytes per full day. IPv6 carried 5.2% of bytes overall. December 30 includes 21 hours." caption="Daily sFlow estimates in UTC. The striped bar represents a partial day." >}}

How close did the estimate come? Adding up the hourly readings from our peering port counters over the same period gave us **30.2 petabytes**. The sFlow estimate came in about 6.4% higher.

Even on Christmas Eve, the internet was busy socialising. In our 19.1 million sFlow samples from December 24 (UTC), we saw **87 networks** exchange traffic in **1,121 distinct pairs**. On average, each network exchanged traffic with **26 others**. That’s quite a Christmas gathering!

### Can you spot Kalle Anka?

At three on Christmas Eve, many Swedish families sit down to watch *Kalle Anka* (Donald Duck). We went looking for him in our traffic graphs.

On one of the networks that delivers SVT Play, we saw **87% more traffic** in the 15 minutes after 15:00 than in the 15 minutes before. The previous Thursday, the increase was just **1%**. Traffic fell sharply as [SVT’s live broadcast](https://www.svt.se/kontakt/kalle-anka-pa-julafton) ended at 16:10.

{{< chart src="christmas-eve.png" alt="Traffic from one content delivery network nearly doubled around 15:00 on Christmas Eve and dropped sharply around 16:10. The previous Thursday showed no comparable rise." caption="The shaded area marks the SVT Play broadcast. Each line shows the change from that afternoon’s 14:45–15:00 average, Stockholm time." >}}

That network carries other services too, so we can’t tell how much of the traffic was Kalle’s. But he does have excellent timing.

## Behind the scenes

A connection announcement usually fits in one sentence. Getting there takes a few more emails. We agree on optics, arrange the cross-connect, check the light levels at both ends and test the port before moving it onto the peering network. Then we get to sign off with a well-earned *Happy peering!*

We completed [seven maintenance windows](https://status.sonix.network/history) this year.

- In February, we moved services in stages, including [IXP Manager](https://status.sonix.network/incidents/48rg40ft8kr5) and the [Kista Gate point of presence](https://status.sonix.network/incidents/wrymtrswlrqg).
- In April and May, we worked on [inter-site capacity at City Hosting](https://status.sonix.network/incidents/mrpd2zcb8lw6) and backbone links at [Digital Realty and Equinix SK1](https://status.sonix.network/incidents/cj75cv6szrdh) and [Equinix SK2](https://status.sonix.network/incidents/3h34wk52gwcp).
- In October, we [reconfigured hardware and worked on transport at Riverlake and SK2](https://status.sonix.network/incidents/37fqqwnbqdbd). We also carried out [emergency security maintenance on IXP Manager](https://status.sonix.network/incidents/2g517w4c47kz).

We had two incidents in Stockholm in April. On [April 15](https://status.sonix.network/incidents/tbj0t06yy2w4), intermittent connectivity affected BGP sessions to the route server. The exchange continued to forward traffic. We replaced the affected optical modules and restored normal operation.

On [April 22](https://status.sonix.network/incidents/f2gbfzff6f13), the backbone link between Equinix SK1 and Digital Realty repeatedly went down and came back up, causing a partial outage. The link remained stable after we replaced the optics.

## What’s next?

We’d love to see more local networks exchanging traffic in Gothenburg and Malmö in 2027. If you know a network that could make good use of a free port in any of our three cities, please [send them our way](/join/).

We’re always grateful for [equipment donations](/donate/).

## Acknowledgements

Thank you to our sponsors [Obenet](https://obe.net/), [31173 Services](https://www.31173.se/), [City Hosting](https://cityhosting.se/en/) and [GetGeek](https://getgeek.se/).

To everyone who donated equipment, answered a late-night message, patched a fibre or spent a maintenance window with us, thank you. And to all our members, thanks for trusting us with your traffic.

Gott nytt år!

**The SONIX Team 🌀**
