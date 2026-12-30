+++
title = "SONIX is growing all across Sweden"
date = 2024-12-30T16:42:34Z
author = "SONIX Team"
tags = ["Year in review"]
description = "We launched SONIX Malmö, connected 23 new ASNs across Sweden and brought our first 400G member online."
banner_alt = "Gold SONIX lettering on a white background with a gold border."
source = "https://www.linkedin.com/pulse/sonix-growing-all-across-sweden-sonix-network-jkvlf/"
+++

[SONIX](/) is a non-profit Internet Exchange Point (IXP) dedicated to enhancing connectivity across Sweden by making it more robust, affordable and efficient for everyone.

As the year concludes, we reflect on our progress and achievements over the past year and beyond.

## The Recap

Over the past year, many exciting developments have taken place:

- We launched our [SONIX Malmö](https://www.peeringdb.com/ix/4292) IXP.
- We added Points of Presence (PoPs) at Equinix SK1 and City Hosting (CH) in Stockholm.
- A significant portion of our equipment was upgraded to support 400G, enabling us to connect our first 400G Autonomous System Number (ASN).
- We introduced our secure Out-of-Band (OOB) platform, using cost-effective refurbished Cisco vEdge1000 devices sourced from eBay. By porting [OpenWrt to the vEdge1000](https://openwrt.org/inbox/toh/cisco/vedge_1000), we now run modern Linux and WireGuard on it. If you have surplus vEdge devices or other interesting hardware, we’d greatly appreciate your support.
- We connected **[Bredbandskollen](https://www.bredbandskollen.se/)**, currently available in Stockholm, with plans to expand to more locations soon.

## The Numbers

In 2024, our three SONIX IXPs—[Stockholm](https://www.peeringdb.com/ix/3607), [Gothenburg](https://www.peeringdb.com/ix/3745), and [Malmö](https://www.peeringdb.com/ix/4292)—connected 23 unique Autonomous System Numbers (ASNs), bringing our total to 50 unique ASNs. We are actively working to connect additional ASNs, with more developments anticipated in early 2025.

To measure our performance, we maintain an internal "high score list" that tracks the all-time 1-hour average peak traffic on peering ports. This metric focuses solely on incoming traffic and excludes non-peering traffic, such as metro-links between sites, ensuring our statistics remain transparent and accurate.

{{< chart src="high-score.png" alt="Peak traffic in Gothenburg reached 10.3 Gb/s, Malmö 182 Mb/s and Stockholm 97.9 Gb/s." caption="SONIX High Score 2024" >}}

## The Charts

The chart provides an overview of the growth of SONIX, tracking two key metrics over time: connected capacity (measured in Gbps) and the number of members.

[SONIX Malmö](https://www.peeringdb.com/ix/4292), our third and most recent IXP, has been operational for just over a year. Despite being the newest addition, it has seen steady growth, currently offering a connected capacity of 250 Gbps. According to PeeringDB, SONIX Malmö has 7 peers, all with IPv6 capabilities, and offers free ports ranging from 10G to 100G.

{{< chart src="malmo.png" alt="Malmö grew to 7 peers and 250 Gbit/s of connected capacity." caption="SONIX Malmö" >}}

Established as our second IXP, [SONIX Gothenburg](https://www.peeringdb.com/ix/3745) spans two PoPs and boasts a connected capacity of 360 Gbps, making it the largest IXP in Gothenburg in terms of connected capacity. PeeringDB reports that SONIX Gothenburg has 6 peers, all supporting IPv6, and provides free port options from 10G to 100G.

{{< chart src="gothenburg.png" alt="Gothenburg grew to 6 peers and 360 Gbit/s of connected capacity." caption="SONIX Gothenburg" >}}

[SONIX Stockholm](https://www.peeringdb.com/ix/3607), with six PoPs, is the second-largest IXP in terms of connected capacity, currently delivering an impressive 2.8 Tbps in the region. This solidifies its role as a critical hub in Sweden’s digital infrastructure. As per PeeringDB, SONIX Stockholm has 44 peers, all with IPv6 support, and offers free ports ranging from 10G to 400G.

{{< chart src="stockholm.png" alt="Stockholm’s connected capacity rose from about 250 Gbit/s to 2.4 Tbit/s as membership passed 40 in 2024." caption="SONIX Stockholm (not fully up to date)" >}}

## What's next?

Our main goal is to connect more ASNs, and we encourage everyone to spread the word about peering at SONIX.

We’re also working on:

- Migrating our switches to the newly branched [SONiC-202411](https://github.com/sonic-net/sonic-buildimage/tree/202411) NOS. This involves patching and qualifying the software for our hardware, which includes platforms from major ASIC vendors like Broadcom, Marvell Innovium, and Mellanox.
- Expanding **[Bredbandskollen](https://www.bredbandskollen.se/)** to Malmö and Gothenburg.
- Transitioning to **[arouteserver](https://github.com/pierky/arouteserver)** for our route servers, with Malmö already running this setup. Gothenburg and Stockholm are next.

While some of our projects remain under wraps, we can share that potential new PoPs in Stockholm and possibly a new IXP region in Sweden are on the horizon. We are also working on future-proofing our metro capacity to meet increasing demand.

## Acknowledgements

We would like to thank our facility sponsors [Obenet](https://se.linkedin.com/company/obenet), [31173 Services AB](https://se.linkedin.com/company/31173-services) and [City Hosting](https://se.linkedin.com/company/city-hosting) for their trust in the SONIX Team and their continued support. We also thank all the individuals who have given their time, donated equipment and helped us out in other ways. Without all of your support and dedication, this project would not have been possible.

**The SONIX Team**
