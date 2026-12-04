/**
 * Changelog for the header “what changed in this build” section.
 * Newest build first. Keep `dateLabel` in sync with `BALLOT_META.lastContentUpdated`.
 */
export interface SiteUpdatePanel {
  summary: string;
  body?: string;
  bullets?: string[];
}

export interface SiteUpdateBuild {
  dateLabel: string;
  lede: string;
  panels: SiteUpdatePanel[];
}

export const SITE_UPDATE_BUILDS: SiteUpdateBuild[] = [
  {
    dateLabel: 'December 3, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: no new AP calls and no lead changes. Refreshed the Secretary of State count (Dec 3, 5:07 p.m.): Prop 4 is still failing at 49.8% Yes, and the State Senate 6 and 32 and Assembly 72 leads are unchanged. Santa Clara County now labels its results official final (Dec 3), with the same shares. San Diego, Orange and Colorado had no new count.',
        ],
      },
    ],
  },
  {
    dateLabel: 'December 2, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: no new AP calls and no lead changes. Refreshed from the Secretary of State count (Dec 2, 4:15 p.m.): Prop 4 is still failing, now with 49.8% Yes, and the State Senate 6 and 32 and Assembly 72 leads are unchanged. The Colorado judicial retention races (Supreme Court and Court of Appeals) all stay retained as of the Dec 2 update. LA County, San Diego, Orange, Santa Clara and Denver have posted no new counts.',
        ],
      },
    ],
  },
  {
    dateLabel: 'December 1, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: Riverside County certified its final results on Nov 30, so its 11 races here (Superior Court Office 10, Murrieta and Temecula school boards, Temecula Council District 5, Rancho California Water, RCTC Measure A, and the Murrieta and Temecula bond measures) now show as certified. No new AP calls and no lead changes elsewhere. Vote shares refreshed from Secretary of State Dec 1, 2:55 p.m. and LA County Dec 1, 6:00 p.m. San Diego, Orange, Santa Clara, Alameda (certified), Denver, Colorado and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 30, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: no new AP calls today and no lead changes. Vote shares refreshed from the latest counts: Secretary of State Nov 30, 5:21 p.m., LA County Nov 30, 5:46 p.m., San Diego Nov 30, 1:11 p.m., Santa Clara Nov 30, 4:49 p.m. Orange, Riverside, Alameda (certified), Denver, Colorado and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 27, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: no new AP calls today and no lead changes. Vote shares refreshed from the latest counts: Secretary of State Nov 27, 12:37 p.m., LA County Nov 27, 12:33 p.m. San Diego, Orange, Riverside, Santa Clara, Alameda (certified), Denver, Colorado and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 26, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: Alameda County certified its final results on Nov 25, so its 9 local races (Hayward, Chabot-Las Positas, AC Transit, BART, East Bay Parks) are now marked final. No new AP calls and no lead changes elsewhere. Vote shares refreshed: Secretary of State Nov 25, 6:54 p.m., Orange Nov 25, 7:18 p.m., Denver Nov 24 official results. San Diego, LA, Riverside, Santa Clara, Colorado and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 25, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: no new AP calls today and no lead changes. Vote shares refreshed from the latest counts: Secretary of State Nov 25, 5:38 p.m., Riverside Nov 25, 6:00 p.m., LA Nov 25, 4:12 p.m., Santa Clara Nov 25, 4:09 p.m., Orange Nov 24, 5:00 p.m. San Diego, Alameda, Colorado, Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 23, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: no new AP calls today and no lead changes. Vote shares refreshed from the latest counts: Secretary of State Nov 23, 5:23 p.m., Riverside Nov 23, 5:18 p.m., Orange Nov 23, 5:01 p.m. San Diego, LA, Alameda, Santa Clara, Colorado, Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 21, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: no new AP calls today and no lead changes. Vote shares refreshed from the latest counts: Secretary of State Nov 21, 4:37 p.m., Riverside Nov 21, 4:35 p.m., San Diego Nov 20, 5:47 p.m., Orange Nov 20, 5:04 p.m., Santa Clara Nov 20, 4:27 p.m. LA, Alameda, Colorado, Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 19, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: no new AP calls today and no lead changes. Vote shares refreshed from counts as of Nov 19: Secretary of State 5:05 p.m., Los Angeles 7:51 p.m., Orange 5:00 p.m., Riverside 6:04 p.m. San Diego, Santa Clara, Alameda, Colorado, Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 18, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: no new AP calls today and no lead changes. Vote shares refreshed from counts as of Nov 18: Secretary of State 5:21 p.m., Orange 5:03 p.m., Riverside 5:17 p.m., Santa Clara 4:43 p.m. San Diego, LA, Alameda, Colorado, Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 17, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: no new AP calls today. Lead changes: State Senate 32 (Seyarto) now leads with 51.9%. New counts as of Nov 17: Secretary of State 5:25 p.m., LA 6:13 p.m., Orange 5:00 p.m., Riverside 4:55 p.m. San Diego, Santa Clara, Alameda, Colorado, Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 16, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: AP calls U.S. House 23 (Obernolte). New leaders in San Diego’s count: Grossmont-Cuyamaca Measure G now passing (55.2% Yes, needs 55%) and Oceanside Measure S now passing (50.1% Yes). New counts as of Nov 16: Secretary of State 5:41 p.m., San Diego 5:31 p.m., Orange 5:00 p.m., Riverside 4:19 p.m., Santa Clara 4:32 p.m., Alameda 6:53 p.m. LA, Colorado, Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 15, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: AP calls State Senate 4 (Duarte) and Assembly 7 (Slavensky), 33 (Cerros), 68 (Lopez) and 74 (Farias). No leader changes. New counts: Secretary of State Nov 14, 5:16 p.m.; Riverside Nov 14, 4:27 p.m.; Santa Clara Nov 14, 5:14 p.m.; Alameda Nov 13, 6:14 p.m. San Diego, LA, Orange, Colorado, Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 13, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: AP calls U.S. House 4 (Jones) and Prop 42 (passed). New leader in Riverside’s count: Rancho California Water District (Woodrome now holds the fourth seat). Counts as of Nov 13: Secretary of State 5:41 p.m., LA 5:51 p.m., Orange 5:00 p.m., Riverside 5:38 p.m., Santa Clara 3:28 p.m., Colorado 4:40 p.m. MT, Denver 12:47 p.m. MT. San Diego, Alameda and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 12, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: AP calls Prop 5 (passed). New leader in San Diego’s count: Padre Dam Water District Division 1 (Woods). Counts as of Nov 12: Secretary of State 5:26 p.m., San Diego 5:49 p.m., Orange 5:00 p.m., Riverside 5:57 p.m., Santa Clara 5:03 p.m., Colorado 3:45 p.m. MT. LA, Alameda, Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 11, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: AP calls for State Senate 36 (Duncan) and Assembly 70 (Swift). New leaders in the Secretary of State’s count: Assembly 33 (Cerros) and Assembly 72 (Kluwe). Counts as of Nov 11: Secretary of State 5:17 p.m., Orange 5:01 p.m., Riverside 4:21 p.m., Santa Clara 4:52 p.m.; Colorado as of Nov 10, 8:17 p.m. MT. San Diego, LA, Alameda, Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 10, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: AP calls for U.S. House 7 (Matsui) and 40 (Calvert), State Senate 40 (Elliott), nine Assembly seats (3, 9, 12, 34, 42, 47, 63, 71, 75), Board of Equalization 1 (Esparza), and Props 38 (passed) and 40 (failed). New leaders: Assembly 74 (Farias) in the Secretary of State’s count, and Fallbrook Elementary Measure K, now passing at 55.05% Yes in San Diego’s count. Counts as of Nov 10: Secretary of State 5:31 p.m., San Diego 5:56 p.m., LA 5:01 p.m., Orange 5:00 p.m., Riverside 5:47 p.m., Santa Clara 5:08 p.m., Colorado 3:55 p.m. MT. Alameda, Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 9, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: no new AP calls in races on this guide. New leaders in San Diego’s count: Escondido Mayor (Velazquez), Vista Mayor (Zuniga) and Padre Dam Water District Division 1 (Fordyce). Counts as of Nov 9: Secretary of State 5:14 p.m., San Diego 5:57 p.m., LA 4:45 p.m., Orange 5:00 p.m., Riverside 5:55 p.m., Alameda 4:59 p.m., Santa Clara 5:02 p.m., Colorado 5:19 p.m. MT. Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 8, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: AP calls for Insurance Commissioner (Kim) and State Senate District 26 (Hernandez). New leader: Mountain View City Council third seat (Poicon). Counts as of Nov 8: Secretary of State 4:21 p.m., LA 4:02 p.m., Santa Clara 5:03 p.m.; Colorado as of Nov 7, 6:11 p.m. MT. San Diego, Orange, Riverside, Alameda, Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 7, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: AP calls for Controller, Treasurer, Superintendent of Public Instruction, Board of Equalization Districts 2–4, Propositions 1, 2, 3, 41, 43, 44 and 45, LA Sheriff, 14 State Senate and 65 Assembly seats, and Colorado Treasurer, State Board of Education CD1, Amendments 83–87, Propositions NN, 133, 136 and 137, and five Denver-area legislative and RTD seats. Amendment 87 passes (simple majority). New leader: Assembly District 68 (Lopez). Counts as of Nov 7: Secretary of State 5:10 p.m., LA 4:38 p.m., Orange 5:00 p.m., Riverside 4:30 p.m., Santa Clara 4:50 p.m. San Diego, Alameda, Colorado, Denver and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 6, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: AP calls for CA-11 (Wiener), CA-14 (Wahab) and Colorado Propositions 132 and 135 (both pass). New leaders: Assembly District 70 (Swift) and the third Del Mar Union seat (Fitzpatrick). Counts as of Nov 6: Secretary of State 5:37 p.m., San Diego 5:46 p.m., LA 4:37 p.m., Orange 5:00 p.m., Riverside 5:18 p.m., Alameda 5:32 p.m., Santa Clara 5:07 p.m., Colorado 4:28 p.m. MT, Denver 3:49 p.m. MT. Placer is unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 5, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Results: AP calls for CA-29 (Rivas), LA Mayor (Raman) and Colorado Proposition 134 (passes); no leader changes in the new counts. Counts as of Nov 5: Secretary of State 5:47 p.m., San Diego 5:44 p.m., LA 4:34 p.m., Orange 5:00 p.m., Riverside 5:13 p.m., Santa Clara 5:11 p.m., Colorado 3:00 p.m. MT, Denver 4:56 p.m. MT. Alameda (next update Nov 6) and Placer are unchanged.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 4, 2026',
    lede: 'Election results update.',
    panels: [
      {
        summary: 'Election results',
        bullets: [
          'Uncalled contests now show the leader’s share of the vote (a measure’s Yes share), e.g. “Leading: Cohen · 63.8%” or “Passing · 59.4% Yes”.',
          'New AP calls: CA-5 (McClintock), CA-6 (Pan), CA-45 (Tran) and CA-49 (Levin).',
          'New leaders in the latest counts: LA Mayor (Raman), OC Supervisor District 4 (Shaw), Senate District 6 (Niello), Assembly Districts 70 (Ta), 72 (Van Der Mark) and 74 (Davies), Palomar Health Division 3 (Telahun), Rincon del Diablo Water Division 3 (Martinez), La Mesa City Treasurer (Stewart) and the third Del Mar Union seat (Cochrane). Vista Unified’s Measure N is now above the 55% it needs.',
          'Evening AP calls: CA-13 (Gray), CA-22 (Villegas), CA-34 (Gonzales-Torres), CA-47 (Min), CA-48 (Von Wilpert), and Colorado Amendments 81 and 82 (both fail). OC Supervisor District 4 now has a new leader, Traut.',
          'Counts as of Nov 4: Secretary of State 5:18 p.m., San Diego 2:51 a.m., LA 4:28 p.m., Orange 5:00 p.m., Riverside 5:14 p.m., Alameda 2:07 a.m., Santa Clara 4:49 p.m., Placer 12:16 a.m. (from its PDF report), Colorado 6:47 p.m. MT, Denver 4:55 p.m. MT.',
        ],
      },
    ],
  },
  {
    dateLabel: 'November 3, 2026',
    lede: 'Two more ZIPs: Monterey Park and Garden Grove.',
    panels: [
      {
        summary: 'New ZIPs',
        bullets: [
          '91755 (Monterey Park, LA County): CA-28, Assembly 49 and the LA countywide races, plus Monterey Park’s Council District 5, City Clerk, City Treasurer and Measures HOM and AAA.',
          '92841 (Garden Grove, Orange County): CA-45, Senate 36, Assembly 70, Garden Grove’s mayor and Council Districts 1 and 3, Garden Grove Unified Area 2, North Orange County and Coast college seats, Supervisor District 4 (the Stanton part) and MWDOC Division 2.',
          'Contests that only part of a ZIP votes in show “~N% of this ZIP” on the cheat sheet as well as in each contest.',
        ],
      },
      {
        summary: 'Election results',
        bullets: [
          'Results: AP calls for Governor, Lt. Governor, Secretary of State, Attorney General, Props 37 and 39, 36 California House seats and five Colorado races; every other contest shows its election-night leader (county counts as of Nov 3, about 10–10:30 p.m.; later counts for state props, Alameda, Santa Clara, Colorado and some San Diego and Riverside contests, with no leader changes).',
        ],
      },
    ],
  },
  {
    dateLabel: 'October 29, 2026',
    lede: 'A new, easier-to-read look.',
    panels: [
      {
        summary: 'Field Guide design',
        bullets: [
          'Text uses Atkinson Hyperlegible, a typeface designed for legibility, with Fraunces for headings.',
          'Each contest in the cheat sheet is its own card. Confidence is in plain words (Strong pick, Leaning, Weak lean, Toss-up) and the pick is a colored pill.',
          'Toss-ups show two side-by-side cards, “Choose A if …” and “Choose B if …”, and the experience tiebreaker now reads “Still torn?”.',
          'Bigger, rounder buttons, including the choices you mark in each contest.',
          'More newspaper endorsements: the Denver Gazette entries for Colorado Amendment 87 and Propositions 133 and 135 now link the board’s own editorials.',
          'New news explainer: Riverside County Measure A now features City News Service’s piece covering both sides.',
        ],
      },
    ],
  },
  {
    dateLabel: 'October 26, 2026',
    lede: 'Less scrolling: each contest now opens to just your group’s pick, why, and a place to mark your choice.',
    panels: [
      {
        summary: 'Shorter pages',
        bullets: [
          'Race by race now opens a contest the way Quick view does: your group’s pick and reason, then “Mark your choice,” with everything else in one Full details fold. An opened contest went from about seven phone screens to about one.',
          'Candidate cards show the name, party, experience level, role, first paragraph and any red flags; the rest of the bio and the experience breakdown fold under Full bio.',
          'The top of the page is tighter on phones: shorter labels, “How this works” folded, and “Is this exactly my ballot?” moved below the contests. The first contests now show on the first screen.',
        ],
      },
      {
        summary: 'Newspaper endorsements on measures',
        bullets: [
          'More newspaper endorsements: the Sacramento Bee on Prop 1 (Yes); the Mercury News / East Bay Times now says No on Prop 37 (it was listed as Yes), with links to its own editorials on Props 1, 3 and 37.',
        ],
      },
    ],
  },
  {
    dateLabel: 'October 25, 2026',
    lede: 'Picks now use Pew’s new 2026 political typology: nine new voter groups, with every pick rewritten from scratch.',
    panels: [
      {
        summary: 'Nine new voter types',
        bullets: [
          'Pew Research Center released a new political typology in June 2026. Its nine groups, from Leftward Progressives to No Apologies Right, replace the 2021 groups this guide used before. They are new clusters, not renamed old ones.',
          'Every pick, reason, counter-argument and “Vote Yes if / Vote No if” line, about 3,500 in all across 385 contests, was rewritten for the new groups. Picks are based on each group’s values first, with party only as a tiebreaker, so the mixed groups (Left-Out Left, Order and Opportunity Left, Tuned-Out Middle, Pragmatic and Polite Right, Unconventional Right) cross party lines more often.',
          'If you picked a type before, the guide asks you to pick again; your marked choices are kept. Pew’s quiz now places you in a 2026 group.',
          'Experience no longer changes picks. The 2026 picks already weigh competence for the groups that value it, and some groups deliberately favor outsiders. Where a far more experienced candidate is running, a “But consider (experience)” line joins the counter-arguments under the pick, and the summary table’s “Fit + experience” tab is gone. Quick view, the cheat sheet and printouts show each group’s own pick.',
          'New: toss-ups. Where both options fit a group about equally (107 cells, mostly the mixed groups), the pick reads “Toss-up: A / B” and the reason says what tips it each way. For Loyal Liberals, Order and Opportunity Left and Pragmatic and Polite Right, the more experienced candidate is noted as a tiebreaker.',
          'Reasons now cite Pew’s own numbers where one applies (about 1,050 of them), e.g. “84% of Order and Opportunity Left voters back photo ID.” Figures read from Pew’s charts say “about.” To match how the mixed groups say they’ll vote in Pew’s July survey, 33 more Unconventional Right and Tuned-Out Middle picks became toss-ups.',
        ],
      },
      {
        summary: 'Newspaper endorsements on measures',
        bullets: [
          'More newspaper endorsements: the Denver Post on Amendment 86 (Yes) and Prop 134 (No); a link to the Union-Tribune’s own editorial on San Diego Unified Measure M.',
        ],
      },
    ],
  },
  {
    dateLabel: 'October 15, 2026',
    lede: 'Mail your ballot or drop it off? The voting-dates box now explains what’s safest this year, and the printed cheat sheet fits on one page.',
    panels: [
      {
        summary: 'Mail it or drop it off?',
        bullets: [
          'A new note in the voting-dates box covers this year’s Postal Service postmark change, what it means for mailed ballots, and why mailing by Oct 27 (Oct 26 in Denver) or using a drop box is safest. Sources are linked.',
          'California timelines now show Oct 27 as the last day to mail a ballot, following the Secretary of State’s advice to mail at least a week early.',
          'A sign-up button for ballot tracking (Where’s My Ballot? in California, BallotTrax in Denver), so you get a text when your ballot is received and counted. It’s also a step in the quick and race-by-race views.',
        ],
      },
      {
        summary: 'More candidate photos',
        bullets: [
          '125 more candidate portraits, mostly members of Congress and state legislators, for 181 in all. Each is the lead photo of the person’s Wikipedia article, matched by office and district, with credits in ATTRIBUTION.md.',
        ],
      },
      {
        summary: 'Tidier pages in every view',
        bullets: [
          'Everything view: the guide’s background, the nine voter types, the methodology and the all-picks table now fold away, so the ballot starts about 5,000 pixels sooner. Links into them still open the right section.',
          'Quick view: the cheat sheet is now the contest list. Tap a row to open that contest right under it, instead of scrolling to a second copy below.',
          'Race-by-race view: your type’s box keeps the pick, the reason and what it hinges on; the measure’s facts appear once, in the card right after.',
          'The print controls moved into the bar under the ZIP box, and “What changed” moved to the bottom of the page.',
        ],
      },
      {
        summary: 'What each pick hinges on',
        bullets: [
          'Every voter type’s pick on each state proposition now says what the vote hinges on, as both sides: “Yes if … No if ….” Quick view shows your own type’s line right under its pick.',
          'Local measures and Colorado’s statewide measures now have the same “Vote Yes if / Vote No if” lines for every voter type.',
          'Counter-arguments for candidates and local measures now appear in the matching voter type’s row of the picks table instead of a separate list.',
        ],
      },
      {
        summary: 'Props: what it means for you',
        bullets: [
          'Each state proposition now opens with “What it means for you”: whether it costs you anything, who it affects most, and what happens if Yes or No wins. The exact ballot wording is one tap away.',
          'Quick view adds the “Your wallet” line above the Yes and No meanings.',
        ],
      },
      {
        summary: 'Newspaper endorsements on measures',
        bullets: [
          'Props and local measures now show where major newspaper editorial boards stand, each linked to its editorial: the LA Times, SF Chronicle, San Diego Union-Tribune, Sacramento Bee, Mercury News / East Bay Times, Orange County Register, LA Daily News, Denver Post and Denver Gazette.',
          'Quick and race-by-race views show the papers for Yes and for No at the top of each measure. Many papers are still publishing, so more will be added.',
          'More newspaper endorsements: the Mercury News / East Bay Times on Props 1, 2, 3, 4, 5, 37, 40, 41, 42, 43 and 45.',
          'New news explainers: Placer County Measures G and H now link the Sacramento Bee’s own voter guide.',
          'More newspaper endorsements: the San Francisco Chronicle on Prop 2; links to the papers’ own editorials for the Mercury News on Props 5, 40, 41 and 42, the Union-Tribune on Oceanside Measures R and S, and the Denver Gazette on Props NN and 134.',
          'New news explainers: Rocklin Measure C now links the Sacramento Bee’s own voter guide.',
        ],
      },
      {
        summary: 'One-page cheat sheet',
        bullets: [
          'The printed cheat sheet picks the largest type that fits one page, in one or two columns. Section headings stay with their contests.',
          'The type-picks sheet shows one pick per contest; when weighing experience changes it, the plain type fit follows in brackets.',
        ],
      },
    ],
  },
  {
    dateLabel: 'October 14, 2026',
    lede: 'A new welcome wizard helps first-time visitors find their voter type and get a simple cheat sheet. Plus full local ballots for Temecula: ZIPs 92590, 92591 and 92592.',
    panels: [
      {
        summary: 'Welcome wizard: three ways to use the guide',
        bullets: [
          'First-time visitors are asked how they want to use the guide: “Just help me vote, fast,” “Help me decide, race by race,” or “Show me everything.”',
          'The first two then ask which kind of voter you are, with a link to Pew’s official typology quiz and a plain-language description of all nine types to pick from.',
          'Quick and race-by-race views show your type’s pick on every contest’s title bar and at the top of each contest, and fold away the methodology, the nine-column summary table and the typology key. “Show me everything” is the full page as before.',
          'Your printed cheat sheet uses your own choices where you marked them and your type’s pick everywhere else.',
          'A bar under the ZIP box shows how you’re viewing the guide, with links to change your type or view. Your choice stays on this device only.',
          'Quick view keeps each contest short: your type’s pick and why, the candidates (or what a Yes and a No vote do), a warning if the pick has a serious red flag, and your choice box. Everything else is one tap away under “Full details.”',
          'Race-by-race view puts your type’s pick first in each contest, folds the nine-viewpoint table away, and counts how many contests you’ve marked.',
          'In both simpler views, the voting dates fold into one line showing the next deadline, the ballot-source note folds under “Is this exactly my ballot?”, and the header’s print row and changelog step aside.',
          'The site’s color follows the view you pick: teal for quick, indigo for race by race, slate for everything.',
        ],
      },
      {
        summary: 'Easier to get through your ballot',
        bullets: [
          'Quick view opens with a one-screen cheat sheet: every contest and your type’s pick, with your own marks shown as you make them. Tap a row to open that contest.',
          'Race-by-race view has a bar at the bottom of the screen with your progress and a button to the next contest you haven’t marked. Sections in “Jump to section” get a check once every contest in them is marked.',
          '“Send to my phone” makes a link with your marked choices and view, so you can research on a computer and vote with your phone. The choices ride in the part of the link that is never sent to any server, and nothing loads until you tap “Load my choices.”',
          'The voting-dates box can add the remaining deadlines to your calendar.',
          'Shorter header in the simpler views: the ZIP box folds to one line, and the how-to steps fold once you start marking.',
        ],
      },
      {
        summary: 'Temecula',
        bullets: [
          'Temecula City Council District 5 (four candidates), Temecula Valley Unified Trustee Areas 2 and 4, Mt. San Jacinto College Trustee Area 3, and Temecula Valley Unified’s $215 million school bond, Measure S.',
          'Also on these ballots, already in the guide: Rancho California Water District, Riverside Superior Court Office 10 and countywide transportation Measure A. The unincorporated west side of 92590 votes on Murrieta Valley Unified Measure M instead of Measure S.',
          'Contests were placed using the Riverside County Registrar’s own November district map and its final candidate list. Riverside doesn’t publish per-precinct sample ballots, so these weren’t checked against printed ballots the way San Diego’s were.',
        ],
      },
    ],
  },
  {
    dateLabel: 'October 13, 2026',
    lede: 'Full local ballots for 14 more San Diego County ZIPs in Chula Vista, Oceanside, El Cajon, La Mesa, Santee and Vista. Each ballot also opens with your county’s key voting dates, you can mark and print your own choices, and the site loads much faster on phones.',
    panels: [
      {
        summary: 'Chula Vista, Oceanside, El Cajon, La Mesa, Santee and Vista',
        bullets: [
          'Full local ballots for 91910, 91913 and 91915 (Chula Vista); 92054, 92056, 92057 and 92058 (Oceanside); 92020 (El Cajon); 91941 and 91942 (La Mesa); 92071 (Santee); and 92081, 92083 and 92084 (Vista).',
          '34 new contests: mayor and council races in all six cities (plus La Mesa’s treasurer), school and college boards (Southwestern, Sweetwater, Grossmont, Cajon Valley, La Mesa-Spring Valley, Santee, Oceanside, Vista and San Marcos), and Helix, Padre Dam and Vista Irrigation water boards and Tri-City Healthcare.',
          '8 new measures: Oceanside R (prevailing wage and project labor agreements) and S (sales tax), Santee Y (sales tax), and school or college bonds G (Grossmont-Cuyamaca), AA (La Mesa-Spring Valley), BB (Santee), N (Vista Unified) and K (Fallbrook Elementary).',
          'Each ZIP’s contests were matched to the county’s ballot-type map and checked against all 75 of its official sample ballots; every one matched. Where district lines split a ZIP, the share of residents in each contest is shown.',
          'The list of ZIPs with full local ballots, under the ZIP box, is now grouped by county and city with neighborhood names. Tap a ZIP to open its ballot.',
          '91911 now includes Southwestern College Trustee Area 1 (about 8% of the ZIP). 92019 and 92021 are only about 41–44% El Cajon, so they still show statewide, district and countywide races only.',
        ],
      },
      {
        summary: 'How and when to vote',
        bullets: [
          'A new box at the top lists your county’s key dates: when ballots went out, the Oct 19 registration deadline (and same-day registration after it), when vote centers open, and the Election Day rules. Past dates are dimmed and the next one is marked.',
          'Links go to your county’s vote center and drop box lookups, ballot tracking and voter registration. San Diego, Los Angeles, Orange, Riverside, Placer, Alameda and Santa Clara have county-specific details. Other California ZIPs get the statewide rules and lookups.',
          'Denver’s box warns that Colorado doesn’t count postmarks: ballots must reach a drop box or voter center by 7 p.m. Nov 3.',
        ],
      },
      {
        summary: 'Mark your own choices',
        bullets: [
          'At the bottom of every contest, a “Your choice” box lets you pick a candidate, Yes or No, or yes/no for each judge. Your choice then shows on the contest’s title bar even when it’s collapsed.',
          'Pick “My own choices” next to Print my picks to print a one-page sheet of your own choices in ballot order.',
          'Your choices are saved only in this browser, on this device. Nothing is sent anywhere.',
        ],
      },
      {
        summary: 'Faster and easier to read',
        bullets: [
          'The site used to download every local race in the guide; now each ZIP loads only its own. The first download is about a seventh of what it was.',
          'Link and heading colors, the buttons and the viewpoint chips now meet the standard contrast level for readable text.',
        ],
      },
    ],
  },
  {
    dateLabel: 'October 12, 2026',
    lede: 'Every proposition and measure now says plainly what a Yes or No vote does, and links to the other measures it interacts with. Plus one out-of-state ZIP by request: Denver’s 80204.',
    panels: [
      {
        summary: 'Clearer propositions and measures',
        bullets: [
          'Under the ballot question, “What your vote means” says in one sentence what a Yes vote does and what a No vote leaves in place, based on the official voter guide or impartial analysis.',
          '“Read with” links measures that affect each other, such as Props 40, 41 and 42 (if 41 or 42 gets more votes, courts could throw out Prop 40), Colorado’s Amendment 87 and Proposition 136, and Los Angeles Measures PL and EE, which rewrite the same charter section.',
          'Prop 40’s card now says courts could void it if Prop 41 or 42 gets more votes, matching the official analysis, rather than that it would be automatically nullified.',
          'Each side of a measure now shows which parties and newspaper editorial boards back it, how much its campaign has raised and its top donors, from state and local campaign-finance filings. A footnote gives the date the money runs through and the source.',
          'Where a measure has no campaign committee, or funders don’t disclose their donors, the card says so.',
          'Following a link to another race no longer collapses the races you had open.',
        ],
      },
      {
        summary: 'Denver, Colorado: 80204',
        bullets: [
          'West Denver (80204): U.S. Senate, the open CO-1 House seat, Governor, Secretary of State, Treasurer, Attorney General and State Board of Education District 1, built from Colorado’s certified candidate list.',
          'State Senate 34 or 31 and State House 4 or 5 depending on your address, the special election for Denver City Council At-Large Seat B (10 candidates), and RTD District C.',
          'Yes/no retention for the Colorado Supreme Court, Court of Appeals, and Denver District, Juvenile, Probate and County Court judges, with each judge’s Judicial Performance Commission finding.',
          'All 14 statewide amendments and propositions (Amendments 81–87, Propositions NN and 132–137) from the Blue Book, plus Denver Measures 2H, 2I, 2J, 2K and 311 and DPS Measure 4A.',
          'California’s statewide races and propositions don’t show for this ZIP; the page follows Colorado’s ballot order.',
        ],
      },
    ],
  },
  {
    dateLabel: 'October 8, 2026',
    lede: 'Type any California ZIP to see your statewide and district races: every House, State Senate, Assembly and appeals-court contest in the state is now covered. Full local ballots now include Los Angeles, Orange, Riverside, Placer, Alameda and Santa Clara counties alongside San Diego.',
    panels: [
      {
        summary: 'Type any California ZIP',
        bullets: [
          'The ZIP dropdown is now a ZIP box. ZIPs with a full local ballot work as before; any other California ZIP shows the statewide races and propositions plus its district races: U.S. House, State Senate, Assembly, Board of Equalization and Court of Appeal.',
          'Every district race in the state is now covered: all 52 House seats, the 20 State Senate seats up this year, all 80 Assembly seats, and justices on all six Courts of Appeal. Countywide contests already in the guide (San Diego, Los Angeles, Riverside and Placer county offices and measures, and the Bay Area transit measure) now show for every ZIP in those counties.',
          'The guide remembers the last ZIP you typed on this device, so it opens to your ballot next time. Shared links with a ZIP still open that ZIP.',
          'Districts are matched from Census data, using the new Prop 50 congressional map. When district lines split a ZIP, the share shown is a rough estimate by land area.',
        ],
      },
      {
        summary: 'Three ways to read the summary table',
        bullets: [
          '“Fit + experience” is now the default: it keeps strong typology picks, but switches a weak one when a rival is at least two experience levels higher, and fills cells with no typology pick (including multi-seat races and close calls decided by the job’s criteria). Switched cells are marked ⇄, with the reason on hover or tap.',
          '“Experience” lists the most experienced candidate in each race.',
          '“Typology fit” is the original table: picks by worldview.',
          'The printed cheat sheet shows both your Fit + experience pick and your Typology fit pick for every race.',
          'Each race’s cross-typology table is simpler: typology, pick and why. When experience switches a pick, a written explanation comes first (why that group could back the more experienced candidate, and what they give up), followed by the case for the original pick “on fit alone.”',
        ],
      },
      {
        summary: 'Easier to read',
        bullets: [
          'Propositions and local measures now open with what’s on the ballot, what it costs, and the reasons to vote Yes and No side by side, with supporters and opponents under each. Background, who it affects, the detailed numbers and further reading are one tap away.',
          'In candidate races, background paragraphs and debate links are folded under “Background,” so what’s at stake, the experience comparison and the picks come first.',
          'Candidate cards lead with the bio, experience and red flags; positions, money, endorsements and notes fold under one tap.',
          'Proposition and local-measure write-ups were tightened so each fact appears once.',
          'Methodology is shorter and split into side-by-side blocks on wide screens.',
          'Reform California is now plain text, like every other endorsing group, with no logo or link.',
          'One consistent type scale on a 16px base, two weights and no all-caps labels; the experience tables use a smaller size to fit more on screen.',
          'Experience badges now read “Very experienced,” “Experienced,” “Some experience,” or “Little experience.”',
          'On phones, the section menu is a single swipeable row, and each race’s typology picks stack as cards with the full reasoning visible.',
        ],
      },
      {
        summary: 'San Diego: 92116',
        bullets: [
          'Normal Heights / Kensington / University Heights (92116), built from the Registrar’s sample ballots: CA-51, Assembly 78, Supervisor District 4, SDUSD Measure M, and, depending on your address, SDUSD District B, Community College District C and the new County Board of Education District 3 race (Muñoz vs. Brown). No State Senate or City Council race is on these ballots.',
        ],
      },
      {
        summary: 'City of San Diego: 32 more ZIPs',
        bullets: [
          'Every ZIP mainly in the City of San Diego now has its full local ballot, from La Jolla, Point Loma and Downtown to City Heights, Rancho Bernardo, Otay Mesa and San Ysidro, built from the Registrar’s ballot-type map and sample ballots.',
          'New contests: City Council District 8, SDUSD District C, the San Ysidro School District board, Poway Unified Trustee Areas B, C and D, Palomar College Trustee Area 1, Palomar Health Divisions 5 and 7, San Dieguito Union High Trustee Area 3, and Del Mar City Council.',
          'When a ZIP is split, each contest shows roughly what share of residents vote on it; contests reaching fewer than 8% of a ZIP are named in its note instead.',
        ],
      },
      {
        summary: 'Escondido: 3 more ZIPs',
        bullets: [
          'Central and south Escondido (92025), east Escondido (92027) and southwest Escondido / Felicita / Harmony Grove (92029) now have full local ballots, built from the Registrar’s ballot-type map and sample ballots, joining 92026.',
          'New contests: Escondido Union High Trustee Area 1 (Weller vs. Haines), Escondido Union School Trustee Areas 2 (Shulok vs. Ranglas) and 4 (Harper vs. Cascio), Palomar Health Division 3 (Edwards-Tate vs. Telahun) and Rincon del Diablo Water Division 3 (Hoving vs. Martinez).',
        ],
      },
      {
        summary: 'Orange, Riverside and Northern California',
        bullets: [
          'Orange (92868): CA-46, Senate 34, Assembly 68, Orange mayor, MWDOC Division 2 and City Measures I, J and K.',
          'Murrieta (92562): CA-40 (two incumbents, Young Kim vs. Ken Calvert), Senate 32, Assembly 71, Superior Court Office 10, Murrieta Valley Unified seats and Measure M, Rancho California Water and Riverside County Measure A.',
          'Rocklin (95765): CA-6, Senate 6, Assembly 5, Board of Equalization 1, 3rd District Court of Appeal, Rocklin council and Measure C, Rocklin Unified Measure D, and Placer County Measures G and H.',
          'Hayward (94544) and Mountain View (94043): CA-14 and CA-16, Senate 10, Assemblies 20 and 23, Board of Equalization 2, 1st and 6th District Courts of Appeal, city councils and measures, school, college, transit and water boards, and the Bay Area regional transit measure.',
        ],
      },
      {
        summary: 'Ballot designations checked against the state list',
        body: 'Every statewide, Board of Equalization, congressional and legislative candidate’s ballot designation now matches the Secretary of State’s certified list of candidates word for word; ten earlier entries were corrected.',
      },
      {
        summary: 'Los Angeles County: 90028 and 91501',
        bullets: [
          'Countywide: Sheriff (Luna vs. Villanueva), four Superior Court runoffs with LA County Bar ratings, 18 Court of Appeal (2nd District) justices, three LA Community College seats, and County Measures A and E.',
          'Hollywood (90028): CA-30, Board of Equalization 3, State Senate 24 or 26, Assembly 51, LA Mayor (Bass vs. Raman), City Attorney, and all eight City of Los Angeles measures.',
          'Burbank (91501): Senate 20, Assembly 44, Burbank City Council (vote for 3 of 13), clerk, treasurer, Measures C, CC and CD, and Burbank Unified Area 3.',
          'The “Judicial retention” section is now “Judges and justices,” since it also holds trial-court runoffs.',
        ],
      },
    ],
  },
  {
    dateLabel: 'October 7, 2026',
    lede:
      'Every statewide office and all 14 propositions, plus full local ballots for nine San Diego County ZIPs. ZIPs elsewhere in the state show statewide content now; their local races are coming next.',
    panels: [
      {
        summary: 'Eight more San Diego County ZIPs',
        bullets: [
          'Added 91911 and 91914 (Chula Vista), 92009 (Carlsbad), 92026 (Escondido), 92111 (Linda Vista / Clairemont), 92130 (Carmel Valley), 92131 (Scripps Ranch) and 92139 (Paradise Hills), built from the Registrar’s own November sample ballots.',
          'New races: CA-48, 49, 51 and 52; State Senate 18 and 38; Assembly 75, 76, 77, 79 and 80; Supervisor Districts 4 and 5; the Chula Vista, Carlsbad, Escondido and San Diego council and mayoral races; and school, college, water and fire boards.',
          'Many ZIPs are split across districts. A dashed “~45% of this ZIP” tag marks contests that only part of the ZIP votes in, and each ZIP’s note lists smaller contests we don’t cover.',
          'Multi-seat school and fire boards show “Vote for up to 3” with up to three picks per column.',
        ],
      },
      {
        summary: 'What’s covered',
        bullets: [
          'Statewide offices: Governor through Insurance Commissioner, Superintendent of Public Instruction.',
          'All 14 state propositions (Props 1–5 and 37–45), each with the official fiscal summary, who’s for and against, and a Yes/No pick per typology column.',
          'Judicial retention: California Supreme Court and the 4th District Court of Appeal, grouped into one table per court.',
          '92126: Board of Equalization 4, CA-50, Senate 40, Assembly 78, county Assessor and Treasurer-Tax Collector, City Council District 6, County Measures A and B, and SDUSD Measure M.',
        ],
      },
      {
        summary: 'Experience for the job',
        bullets: [
          'Every candidate race lists the office’s legal requirements and 3–5 things the job actually requires, with a side-by-side check of both finalists (✓ met, ~ partly, ✗ not met).',
          'Each candidate gets an overall experience level—Very experienced, Experienced, Some experience, or Little experience—with the evidence behind it; published bar and judicial-evaluation ratings are shown word for word.',
          'Experience informs the picks but never decides them; some voters prefer outsiders.',
        ],
      },
      {
        summary: 'Red flags are now rated',
        bullets: [
          'Each red flag is labeled Severe, Serious, or Worth knowing, with a status (e.g. Alleged, Settled, Official finding) and a line on why it matters for that office.',
          'Only Severe flags outline a candidate card in red; the summary table and print sheet mark picks whose candidate has a Severe or Serious flag.',
          'Policy criticism moved out of red flags into Notes. See “How we rate red flags” under Methodology.',
        ],
      },
      {
        summary: 'New for November',
        bullets: [
          'Races appear in the same order as the printed ballot.',
          'Print my picks: choose your typology column in the header and print a one-page cheat sheet to take to the polls.',
          'Head-to-head polling (where real polls exist) now appears at the race level.',
        ],
      },
    ],
  },
];

/** Build whose `dateLabel` matches `BALLOT_META.lastContentUpdated`, else newest. */
export function siteUpdateBuildForDate(lastContentUpdated: string): SiteUpdateBuild {
  return SITE_UPDATE_BUILDS.find((b) => b.dateLabel === lastContentUpdated) ?? SITE_UPDATE_BUILDS[0];
}

export function earlierSiteUpdateBuilds(lastContentUpdated: string): SiteUpdateBuild[] {
  const current = siteUpdateBuildForDate(lastContentUpdated);
  return SITE_UPDATE_BUILDS.filter((b) => b !== current);
}
