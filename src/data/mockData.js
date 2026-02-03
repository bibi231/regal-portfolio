export const INITIAL_MOCK_CASES = [
    {
        id: '1',
        title: 'Ladoja v. INEC',
        type: 'Constitutional',
        year: '2007',
        outcome: 'Victory (Reinstatement)',
        court: 'Supreme Court',
        citation: '(2007) 12 NWLR (Pt 1047)',
        description: 'Lead counsel to the 1st respondent in the landmark impeachment case of the Governor of Oyo State. The Supreme Court declared the impeachment null and void due to non-compliance with the Constitution, reinstating the Governor.',
        impact: 'A locus classicus on the limits of legislative powers in impeachment proceedings and judicial intervention in defining "political questions".',
        order: 0
    },
    {
        id: '2',
        title: 'Abubakar v. Yar\'Adua',
        type: 'Electoral',
        year: '2008',
        outcome: 'Notable Role',
        court: 'Supreme Court',
        citation: '(2008) Legalpedia (SC) 53926',
        description: 'Counsel in the presidential election petition challenging the return of Umaru Musa Yar\'Adua as President.Addressed critical issues regarding the standard of proof required to nullify a presidential election.',
        impact: 'Contributed significantly to Nigerian electoral jurisprudence, particularly on the burden of proof placed on petitioners alleging non-compliance.',
        order: 1
    },
    {
        id: '3',
        title: 'Amaechi v. INEC',
        type: 'Pre-Election',
        year: '2008',
        outcome: 'Landmark Precedent',
        court: 'Supreme Court',
        citation: '(2008) 5 NWLR (Pt 1080) 227',
        description: 'Played a significant role in the proceedings of what is popularly known as the "K-Leg" case. The court held that political parties, not individuals, are the candidates in elections.',
        impact: 'Established the principle of party supremacy in candidate nomination, remaining one of the most cited authorities in Nigerian election law.',
        order: 2
    },
    {
        id: '4',
        title: 'Buhari v. Obasanjo',
        type: 'Electoral',
        year: '2005',
        outcome: 'Supreme Court Decision',
        court: 'Supreme Court',
        citation: '(2005) 13 NWLR (Pt 941) 1',
        description: 'Involved in the presidential election petition arising from the 2003 general elections. The case tested the boundaries of electoral compliance and evidence admissibility.',
        impact: 'Helped clarify the legal requirements for proving substantial non-compliance with the Electoral Act.',
        order: 3
    },
    {
        id: '5',
        title: 'Shettima v. Goni',
        type: 'Electoral',
        year: '2011',
        outcome: 'Victory',
        court: 'Supreme Court',
        citation: 'SC/332/2011',
        description: 'Lead counsel in the consolidated appeals regarding the Borno State governorship election. Successfully argued on complex issues of time limitations for election tribunals.',
        impact: 'Set important precedents regarding the 180-day limitation for election petitions under Section 285(6) of the 1999 Constitution (as amended).',
        order: 4
    },
    {
        id: '6',
        title: 'NBA v. AGF & Ors',
        type: 'Public Interest / Human Rights',
        year: '2022',
        outcome: 'Victory',
        court: 'Federal High Court',
        citation: 'Suit No: FHC/ABJ/CS/515/2021',
        description: 'Lead Counsel to the Nigerian Bar Association in a public interest suit challenging Regulation 127 of the Nigeria Police Force, which authorized the dismissal of unmarried pregnant policewomen.',
        impact: 'The court struck down the regulation as discriminatory and unconstitutional, a major victory for women\'s rights and gender equality in Nigeria.',
        order: 5
    },
    {
        id: '7',
        title: 'J.K. Gadzama, SAN v. NBA',
        type: 'Association Law',
        year: '2016-2019',
        outcome: 'Major Litigation',
        court: 'High Court',
        citation: 'Suit No: CV/2387/16',
        description: 'Challenged the outcome of the 2016 Nigerian Bar Association presidential election, raising fundamental questions about the integrity of the association\'s electronic voting system.',
        impact: 'Led to significant reforms and discussions regarding transparency in the NBA\'s electoral processes.',
        order: 6
    },
    {
        id: '8',
        title: 'Re: PHCN Liquidation',
        type: 'Corporate / Insolvency',
        year: '2013',
        outcome: 'Successful Winding-Up',
        court: 'Advisory / Corporate',
        citation: 'Official Assignment',
        description: 'Appointed as the Liquidator for the Power Holding Company of Nigeria (PHCN) Plc. Managed the complex legal winding-up process of the national utility company during privatization.',
        impact: 'Facilitated one of the largest privatization exercises in African history, ensuring legal compliance during the unbundling of Nigeria\'s power sector.',
        order: 7
    },
    {
        id: '9',
        title: 'GTBank Receiver Manager',
        type: 'Banking / Insolvency',
        year: '2019',
        outcome: 'Ongoing Mandate',
        court: 'Commercial',
        citation: 'Regulatory Appointment',
        description: 'Appointed as Receiver/Manager by Guaranty Trust Bank (GTBank) in major asset recovery proceedings involving multibillion-naira credit facilities.',
        impact: 'Demonstrates high-level expertise in debt recovery, insolvency resolution, and banking law enforcement.',
        order: 8
    },
    {
        id: '10',
        title: 'Okonkwo v. INEC',
        type: 'Electoral',
        year: '2003',
        outcome: 'Victory',
        court: 'Court of Appeal',
        citation: '(2004) 1 NWLR (Pt 854)',
        description: 'Represented the Independent National Electoral Commission in a key appeal concerning the Anambra Senatorial District election. Successfully defended the Commission\'s stance.',
        impact: 'Reinforced the regulatory powers of INEC in determining the validity of election returns.',
        order: 9
    },
    {
        id: '11',
        title: 'Air France Litigation',
        type: 'International / Aviation',
        year: '2015',
        outcome: 'Expert Opinion',
        court: 'Tribunal de Grande Instance de Toulouse',
        citation: 'International Proceedings',
        description: 'Provided expert legal opinion on damages recoverable under Nigerian law in litigation involving a major aircraft manufacturer and Air France.',
        impact: 'Showcased the firm\'s capacity for cross-border litigation and expertise in international aviation law.',
        order: 10
    }
];

export const INITIAL_MOCK_TEAM = [
    {
        id: '1',
        name: 'Chief Joe-Kyari Gadzama, SAN',
        role: 'Founding Principal',
        title: 'Founding Principal',
        category: 'Partners',
        image: '/assets/team/jkg.jpg', // Placeholder
        bio: 'Chief Joe-Kyari Gadzama, SAN is one of Nigeria\'s most distinguished legal practitioners. Called to the Nigerian Bar in 1986 and elevated to the rank of Senior Advocate of Nigeria (SAN) in 1998, he has cultivated a reputation for excellence in litigation, arbitration, and corporate legal advisory. He is a Life Bencher and the first Chairman of the NBA Section on Public Interest and Development Law (SPIDEL).',
        education: ['University of Maiduguri (LL.B Hons)', 'Nigerian Law School (B.L)', 'Keble College, Oxford', 'London School of Economics'],
        practiceAreas: ['Litigation', 'Arbitration', 'Election Petitions', 'Corporate Law'],
        email: 'jkg@j-kgadzamallp.com',
        profileUrl: 'https://j-kgadzamallp.com/our-people/partners/chief-joe-kyari-gadzama-san',
        order: 0
    },
    {
        id: '2',
        name: 'Prof. Tahir Mamman, OON, SAN',
        role: 'Partner',
        title: 'Partner',
        category: 'Partners',
        image: null,
        bio: 'Professor Tahir Mamman, OON, SAN, is a distinguished legal scholar and Senior Advocate of Nigeria. He is a leading expert in constitutional law and human rights, with extensive experience in academia and legal practice.',
        education: ['University of Maiduguri (LL.B)', 'University of Warwick (PhD)'],
        practiceAreas: ['Constitutional Law', 'Human Rights', 'Education Law'],
        email: 'info@j-kgadzamallp.com',
        profileUrl: '#',
        order: 1
    }
];
