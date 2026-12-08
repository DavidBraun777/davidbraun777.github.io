# Research Identity and Publication Attribution

This is internal maintenance documentation. It records the identity boundary used
for publication data on `dbraun.io`; it is not intended as normal public website
copy.

## Verified website-owner identity

- Name: David J. Braun
- Publication byline: D. J. Braun
- Affiliation: Department of Physics, Augsburg University, Minneapolis, MN, USA
- Verified authored work: DOI `10.1029/2018JA025505`

The DOI-keyed allowlist in `src/data/research.ts` is the source of truth for authored
journal publications. Every rendered peer-reviewed journal work must use an
allowlisted DOI and the identity associated with that DOI. The integrity tests in
`src/__tests__/content/research-identity.test.ts` verify this boundary.

## Owner-confirmed application facts

The December 8, 2026 application CV records one Augsburg B.S., awarded in April
2018, with Mathematics and Computer Science majors and a Physics minor. The
additional Computer Science major was completed in 2020. The St. Thomas M.S. in
Artificial Intelligence and Graduate Certificate in Big Data remain expected in
December 2026 until completion is confirmed.

David confirmed that the Urarina paper was accepted at IEEE LA-CCI 2026 and
presented by coauthor Michael Dorin. That presentation does not establish
proceedings publication. Add a DOI or proceedings link only after verification;
keep unpublished artifacts private unless their release is separately cleared.

## Namesake boundary

The D. Braun affiliated with the Laboratory for Atmospheric and Space Physics
(LASP) at the University of Colorado Boulder on the earlier REPT instrument
publications is a different researcher. These works do not belong in David J.
Braun's authored-output inventory:

- DOI `10.1007/s11214-012-9950-9`
- DOI `10.1007/978-1-4899-7433-4_11`

Do not infer authorship from name matching alone. New works require DOI-level
verification of the byline and affiliation before they are added to the allowlist.

## Legitimate REPT and MagEIS context

The collaborative 2018 JGR: Space Physics study incorporated radiation-belt
observations from REPT and MagEIS aboard NASA's Van Allen Probes. The site may
describe those instruments as scientific data context for that study. It must not
imply that David J. Braun developed either instrument, belonged to an instrument
team, authored the earlier REPT instrument article or chapter, or personally
performed every analysis in the collaboration.

## External research profiles

Keep ORCID, Google Scholar, Scopus, Web of Science, ResearchGate, and AGU as public
research-profile links, but do not automatically import works from these profiles
or any other name-matched index. New publications still require DOI-level byline
and affiliation verification against the identity boundary above before they can
be added to the authored-work allowlist.

The Scopus record was manually verified on September 15, 2026 and currently shows:

- D. J. Braun
- Augsburg University
- Scopus Author ID `57197365260`
- ORCID `0009-0003-9821-8349`
- The verified 2018 JGR: Space Physics publication, “EMIC Wave Events During the
  Four GEM QARBM Challenge Intervals,” DOI `10.1029/2018JA025505`

This verification supersedes the earlier concern about an incorrect author merge.
The Scopus profile is included in the public research-profile links, footer links,
and Person `sameAs` structured data. Linking a profile does not verify every work
it may contain or replace the DOI-level publication safeguards above.
