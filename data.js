/* 확정된 정보만 입력하세요. 사용 방법과 항목 예시는 README.md를 참고하세요.
   ※ 지금은 임시 데이터입니다.
      - 시간표·기조강연 연사·Rewarded Talk 발표자: 15회 최종 스케줄표 기준 (2027-01-14, 제목 "Title"은 아직 미정)
      - 구두발표(4명, 오전 배수현·정진환 / 오후 강대시·노지형)·포스터(18명)·플래시 토크(13명): 2026-12-16 받은 신청자 명단(영어 이름은 연구실 홈페이지·논문 표기, 안하진·이유선은 못 찾아 추정). 제목·초록은 아직 미수령, 플래시 토크는 제목 없음
      - Rewarded Talk 2·3(Harin Kim, Byeongchan Kim)의 제목: 2025 포스터 제목을 임시로 사용
      - 시상 부문, 경품: 2024 프로그램북을 참고한 임시 항목
      실제 정보로 바꾼 뒤 draft 줄을 지우면 상단의 "임시 데이터" 안내가 사라집니다. */
window.SYMPOSIUM = {
  draft: "Draft data. Presenters are confirmed; talk titles and abstracts will be added as they arrive. Award categories are placeholders.",
  event: {
    date: "2027-01-14",
    dateLabel: "2027. 01. 14 (THU)",
    venue: "DGIST E7, L29",
    venueNote: "Venue details and directions will be announced.",
    mapUrl: ""
  },
  notices: [],
  schedule: [
    {"time": "10:00–10:30", "type": "registration", "title": "Registration"},
    {"time": "10:30–10:40", "type": "opening", "title": "Opening Remarks", "speaker": "Prof. Hankyung Choe", "affiliation": "Department Chair of BS, DGIST"},
    {"time": "10:40–11:10", "type": "keynote", "title": "Keynote Lecture 1", "speaker": "Prof. Hyungju Park", "affiliation": "KBRI", "ref": "keynote-01"},
    {"time": "11:10–11:40", "type": "oral", "title": "Student Oral Presentation", "talks": [{"label": "Student Oral Presentation 1", "ref": "oral-01", "title": "", "speaker": "Soohyeon Bae", "affiliation": "Laboratory of Brain Signal and Synapse Research"}, {"label": "Student Oral Presentation 2", "ref": "oral-02", "title": "", "speaker": "Jinhwan Jung", "affiliation": "Laboratory of Structural Learning and Neuromodulation"}]},
    {"time": "11:40–11:50", "type": "photo", "title": "Photo Time"},
    {"time": "11:50–13:30", "type": "lunch", "title": "Lunch Time & Poster Session", "ref": "posters"},
    {"time": "13:30–14:00", "type": "keynote", "title": "Keynote Lecture 2", "speaker": "Prof. Hanbin Jeong", "affiliation": "DGIST", "ref": "keynote-02"},
    {"time": "14:00–14:30", "type": "oral", "title": "Student Oral Presentation", "talks": [{"label": "Student Oral Presentation 3", "ref": "oral-03", "title": "", "speaker": "Dae-Si Kang", "affiliation": "Behavioral Neuroepigenetics Laboratory, KBRI"}, {"label": "Student Oral Presentation 4", "ref": "oral-04", "title": "", "speaker": "Ji-Hyeong Ro", "affiliation": "Brain Development Imaging Lab, KBRI"}]},
    {"time": "14:30–14:40", "type": "coffee", "title": "Coffee Break"},
    {"time": "14:40–16:00", "type": "flash", "title": "Flash Talk", "ref": "flash"},
    {"time": "16:00–16:45", "type": "rewarded", "title": "Rewarded Talk", "talks": [{"label": "Rewarded Talk 1", "ref": "rewarded-01", "title": "", "speaker": "Jimin Kim", "affiliation": "DGIST"}, {"label": "Rewarded Talk 2", "ref": "rewarded-02", "title": "Cell-type and regional role of core clock gene, Bmal1, in sleep homeostasis", "speaker": "Harin Kim", "affiliation": "DGIST"}, {"label": "Rewarded Talk 3", "ref": "rewarded-03", "title": "Slitrk paralogs configure excitatory synaptic specificity via different extracellular and intracellular mechanisms", "speaker": "Byeongchan Kim", "affiliation": "DGIST"}]},
    {"time": "16:45–16:55", "type": "award", "title": "Award Ceremony", "speaker": "Prof. Myungin Baek", "affiliation": "Department of BS, DGIST", "ref": "awards"},
    {"time": "16:55–17:05", "type": "closing", "title": "Closing Remarks"},
    {"time": "17:05–18:00", "type": "social", "title": "Team-Building Activity"}
  ],
  keynote: [
    {"number": "01", "title": "Astrocyte-neuron communication regulating memory formation", "speaker": "Prof. Hyungju Park", "affiliation": "ICN Laboratory, Korea Brain Research Institute (KBRI)", "time": "10:40", "photo": "./assets/speakers/hyungju-park.jpg", "bio": "Hyungju Park is a Principal Research Scientist and Principal Investigator of the Intercellular communication for Cognitive enhancement & Neural plasticity (ICN) Laboratory in the Neurovascular Unit Research Group at the Korea Brain Research Institute (KBRI). He received his B.S. and Ph.D. in Biological Science from Seoul National University, then trained as a postdoctoral fellow at KIST and at UC Berkeley with Mu-ming Poo. He has led his laboratory at KBRI since 2015 and was a visiting scientist at the Picower Institute for Learning and Memory, MIT (2025–2026). His research explores how neuron–astrocyte interactions and muscle–brain communication shape learning and memory, and how age-associated memory decline might be restored.", "abstract": "Memory formation requires activity-dependent remodeling of adult neural circuits through both synapse formation and elimination. Although astrocytes prune synapses during development, how they regulate adult connectivity and memory remains unclear. Here, we present two astrocyte-neuron communication mechanisms that maintain adult synaptic homeostasis and memory. First, we examined astrocytic phagocytosis mediated by multiple epidermal growth factor-like domains 10 (MEGF10) and MER proto-oncogene tyrosine kinase (MERTK). Astrocyte-specific deletion of MEGF10 or MERTK in the adult dorsal hippocampus or dorsal striatum selectively impairs excitatory synapse removal, causing excessive connectivity and impaired long-term synaptic plasticity. In the dorsal striatum, astrocytic phagocytosis was shown to be pathway-specific, acting selectively on corticostriatal, but not on thalamostriatal inputs. Disrupting this pathway impairs hippocampus-dependent explicit memory and striatum-dependent motor learning. Second, we profiled the learning-induced hippocampal astrocytic secretome in vivo using astrocyte-specific, endoplasmic reticulum-targeted proximity labeling followed by mass spectrometry. Learning selectively induces cathepsin D (CtsD) in hippocampal astrocytes, and neuronal activity drives its extracellular secretion. Neutralizing extracellular CtsD or reducing astrocytic CtsD expression impairs hippocampal long-term potentiation and memory. Mechanistically, secreted CtsD could degrade the extracellular matrix (ECM), whereas CtsD depletion causes ECM accumulation and abnormal multisynaptic boutons. Normalizing ECM levels via human CtsD re-expression or partial chondroitinase ABC digestion restores memory. Together, our findings indicate that astrocytes regulate adult memory formation through phagocytic synapse turnover and proteolytic ECM remodeling.", "publications": ["Kim H, Shin S, Han J, Yun K, Kim J-S, Park H. Serpina1e mediates the exercise-induced enhancement of hippocampal memory in male mice. Nat Commun. 2026;17:5018.", "Kim J-y, Kim H, Chung WS, Park H. Selective regulation of corticostriatal synapses by astrocytic phagocytosis. Nat Commun. 2025;16:2504.", "Lee J-H, Kim J-Y, Noh S, Lee H, Lee SY, Mun JY, Park H, Chung W-S. Astrocytes phagocytose adult hippocampal synapses for circuit homeostasis. Nature. 2021;590:612–617.", "Park H, Popescu A, Poo MM. Essential role of presynaptic NMDA receptors in activity-dependent BDNF secretion and corticostriatal LTP. Neuron. 2014;84:1009–1022."]},
    {"number": "02", "title": "How We Hear: The Mechanosensory Transduction (MT) Complex of the Inner Ear", "speaker": "Prof. Hanbin Jeong", "affiliation": "Department of Brain Sciences, DGIST", "time": "13:30", "photo": "./assets/speakers/hanbin-jeong.jpg", "bio": "Hanbin Jeong is an Assistant Professor in the Department of Brain Sciences at DGIST, where he has led the Laboratory of Membrane Protein and Structural Cell Biology since 2026. He received his B.S. and Ph.D. from UNIST, where he determined crystal structures of proteins at organelle contact sites with Changwook Lee. As a postdoctoral fellow with Eric Gouaux at the Vollum Institute, OHSU / HHMI (2021–2026), he solved cryo-EM structures of the native TMC-1 and TMC-2 mechanosensory transduction complexes. His honors include the NRF Post-Doctoral Overseas Fellowship and the Vollum Institute Paper of the Year.", "abstract": "Hearing and balance rely on the mechanosensory transduction (MT) channel, a highly specialized molecular machine that converts mechanical forces into electrochemical signals in sensory cells. Despite its essential role in auditory and vestibular function, the structural organization and mechanistic principles of the MT channel have remained incompletely understood. Here, we present the single-particle cryo-EM structure of the native TMC-1 complex isolated from C. elegans. The overall architecture of the complex adopts two-fold rotational symmetry, in which TMC-1 forms a domain-swapped dimer through its C-terminal transmembrane helices. This arrangement reveals an unexpected mode of TMC-1 assembly and provides a structural framework for understanding how individual subunits cooperate within the channel complex. The auxiliary subunit TMIE is present in two copies and resides at the periphery of the complex, where it is positioned close to the pore-forming transmembrane helices of TMC-1. This location suggests that TMIE contributes to lipid-mediated stabilization and may influence the mechanical or conformational properties of the channel. In addition, CALM-1, an orthologue of the vertebrate Ca2+-binding protein CIB2, binds to the cytosolic face of TMC-1 through highly conserved residues. Together with molecular dynamics simulations, our structural analysis enables visualization of the membrane-embedded TMC-1 complex and supports a structure-based model for MT-channel gating by mechanical force. Comparison with the native TMC-2 complex further reveals conserved protein–lipid interactions and a shared α-helical structural motif within the pore-forming helices. These findings suggest that TMC-1 and TMC-2 use a common structural element for force-dependent gating and provide mechanistic insight into TMC-mediated mechanosensory transduction.", "publications": ["Jeong H*, Clark S*, Goehring A, Dehghani-Ghahnaviyeh S, Rasouli A, Tajkhorshid E, Gouaux E. Structures of the TMC-1 complex illuminate mechanosensory transduction. Nature. 2022;610:796–803.", "Clark S*, Jeong H*, Posert R, Goehring A, Gouaux E. The structure of the Caenorhabditis elegans TMC-2 complex suggests roles of lipid-mediated subunit contacts in mechanosensory transduction. PNAS. 2024;121:e2314096121.", "Clark S, Jeong H, Goehring A, Kang Y, Gouaux E. Large-scale growth of C. elegans and isolation of membrane protein complexes. Nat Protoc. 2023;18:2699–2716.", "Jeong H, Park J, Jun Y, Lee C. Crystal structures of Mmm1 and Mdm12–Mmm1 reveal mechanistic insight into phospholipid trafficking at ER-mitochondria contact sites. PNAS. 2017;114:E9502–E9511."]}
  ],
  oral: [
    {"number": "01", "title": "", "speaker": "Soohyeon Bae", "affiliation": "Laboratory of Brain Signal and Synapse Research"},
    {"number": "02", "title": "", "speaker": "Jinhwan Jung", "affiliation": "Laboratory of Structural Learning and Neuromodulation"},
    {"number": "03", "title": "", "speaker": "Dae-Si Kang", "affiliation": "Behavioral Neuroepigenetics Laboratory, KBRI"},
    {"number": "04", "title": "", "speaker": "Ji-Hyeong Ro", "affiliation": "Brain Development Imaging Lab, KBRI"}
  ],
  posters: [
    {"number": "P01", "title": "", "speaker": "Chan Yeong Kim", "affiliation": "Laboratory of Animal Behavior and Circadian rhythm"},
    {"number": "P02", "title": "", "speaker": "Jihye Cho", "affiliation": "Laboratory of Neurobehavior and Neural Circuits"},
    {"number": "P03", "title": "", "speaker": "Semin Hwangbo", "affiliation": "Laboratory of Neurobehavior and Neural Circuits"},
    {"number": "P04", "title": "", "speaker": "Seunghee Oh", "affiliation": "Laboratory of Neurobehavior and Neural Circuits"},
    {"number": "P05", "title": "", "speaker": "HoJin Nam", "affiliation": "Laboratory of Neurobehavior and Neural Circuits"},
    {"number": "P06", "title": "", "speaker": "Taehyun Kim", "affiliation": "Laboratory of Neurobehavior and Neural Circuits"},
    {"number": "P07", "title": "", "speaker": "Yunseo Kim", "affiliation": "Laboratory of Neurobehavior and Neural Circuits"},
    {"number": "P08", "title": "", "speaker": "Yong Geon Kim", "affiliation": "Locomotor Neurocircuit Laboratory"},
    {"number": "P09", "title": "", "speaker": "Min Gi Cho", "affiliation": "Laboratory of Neurodegenerative Diseases and Aging"},
    {"number": "P10", "title": "", "speaker": "Hae Min Kwon", "affiliation": "Laboratory of Neurodegenerative Diseases and Aging"},
    {"number": "P11", "title": "", "speaker": "Sangsoo Jeon", "affiliation": "Laboratory of Environmental Biotechnology"},
    {"number": "P12", "title": "", "speaker": "Hyeon Chang Ju", "affiliation": "Laboratory of Chemical Senses"},
    {"number": "P13", "title": "", "speaker": "Sehyeon Hwang", "affiliation": "Laboratory of Molecular Psychiatry"},
    {"number": "P14", "title": "", "speaker": "Eungyeong Cho", "affiliation": "Laboratory of Structural Learning and Neuromodulation"},
    {"number": "P15", "title": "", "speaker": "Seojung Kim", "affiliation": "Laboratory of Affective Neuroscience"},
    {"number": "P16", "title": "", "speaker": "Gawon Lee", "affiliation": "Neural Dynamics Laboratory"},
    {"number": "P17", "title": "", "speaker": "Wonjin Yang", "affiliation": "Laboratory of Protein Biophysics"},
    {"number": "P18", "title": "", "speaker": "Juhyeong Jeon", "affiliation": "Laboratory of Protein Biophysics"}
  ],
  flash: [
    {"number": "01", "title": "", "speaker": "Jihye Seo", "affiliation": "Laboratory of Affective Neuroscience"},
    {"number": "02", "title": "", "speaker": "Ja Hoon Yoon", "affiliation": "Laboratory of Neurodegenerative Diseases and Aging"},
    {"number": "03", "title": "", "speaker": "Eunji Kim", "affiliation": "Laboratory of Neuronal Cell Death"},
    {"number": "04", "title": "", "speaker": "Ji-Min Yu", "affiliation": "Laboratory of Neurometabolism"},
    {"number": "05", "title": "", "speaker": "Hajin Ahn", "affiliation": "Laboratory of Axon Regeneration and Degeneration"},
    {"number": "06", "title": "", "speaker": "Yuseon Lee", "affiliation": "Laboratory of Environmental Biotechnology"},
    {"number": "07", "title": "", "speaker": "Yoonji Jeong", "affiliation": "Laboratory of Protein Biophysics"},
    {"number": "08", "title": "", "speaker": "Seungbeom Kim", "affiliation": "Laboratory of Synapse and Circuits Dynamics"},
    {"number": "09", "title": "", "speaker": "Seung A Choi", "affiliation": "Neural Regeneration Laboratory, KBRI"},
    {"number": "10", "title": "", "speaker": "Dabin Jung", "affiliation": "Synapse Disorder Laboratory"},
    {"number": "11", "title": "", "speaker": "Nayeon Kim", "affiliation": "Locomotor Neurocircuit Laboratory"},
    {"number": "12", "title": "", "speaker": "Yunseo Kim", "affiliation": "Laboratory of Neurobehavior and Neural Circuits"},
    {"number": "13", "title": "", "speaker": "Jisup Lim", "affiliation": "Optical Neurophysiology Laboratory"}
  ],
  rewarded: [
    {"number": "01", "title": "", "speaker": "Jimin Kim", "affiliation": "DGIST", "time": "16:00"},
    {"number": "02", "title": "Cell-type and regional role of core clock gene, Bmal1, in sleep homeostasis", "speaker": "Harin Kim", "affiliation": "DGIST", "time": "16:15"},
    {"number": "03", "title": "Slitrk paralogs configure excitatory synaptic specificity via different extracellular and intracellular mechanisms", "speaker": "Byeongchan Kim", "affiliation": "DGIST", "time": "16:30"}
  ],
  awards: [
    {"name": "Best Oral Presentation Award", "detail": "Award for the best oral presentation (placeholder)"},
    {"name": "Best Poster Award", "detail": "Award for the best poster presentation (placeholder)"}
  ],
  prizes: [
    {"name": "Lucky Draw", "detail": "Open to all attendees. Collect three stamps on the name tag you receive at registration to get a draw ticket.\n1st Wireless headphones (1) · 2nd Gift card (2) · 3rd Wireless mouse (3) · 4th Food delivery coupon (5)"},
    {"name": "Questioner Rewards", "detail": "Everyone who asks a question receives a souvenir (first come, first served; while supplies last)."}
  ],
  laboratories: [
    {"name": "Laboratory of Neurobehavior and Neural Circuits", "detail": "Prof. Kyuhyung Kim", "group": "In DGIST", "photo": "assets/labs/kyuhyung-kim.webp"},
    {"name": "Laboratory of Brain Signal and Synapse Research", "detail": "Prof. Byungchang Suh", "group": "In DGIST", "photo": "assets/labs/byungchang-suh.webp"},
    {"name": "Laboratory of Synapse and Circuits Dynamics", "detail": "Prof. Meanhwan Kim", "group": "In DGIST", "photo": "assets/labs/meanhwan-kim.webp"},
    {"name": "Laboratory of Neurometabolism", "detail": "Prof. Eunkyoung Kim", "group": "In DGIST", "photo": "assets/labs/eunkyoung-kim.webp"},
    {"name": "Locomotor Neurocircuit Laboratory", "detail": "Prof. Myungin Baek", "group": "In DGIST", "photo": "assets/labs/myungin-baek.webp"},
    {"name": "Laboratory of Chemical Senses", "detail": "Prof. Cheil Moon", "group": "In DGIST", "photo": "assets/labs/cheil-moon.webp"},
    {"name": "Synapse Disorder Laboratory", "detail": "Prof. Jiwon Um", "group": "In DGIST", "photo": "assets/labs/jiwon-um.webp"},
    {"name": "Laboratory of Neuronal Cell Death", "detail": "Prof. Seongwoon Yu", "group": "In DGIST", "photo": "assets/labs/seongwoon-yu.webp"},
    {"name": "Laboratory of Molecular Psychiatry", "detail": "Prof. Yongseok Oh", "group": "In DGIST", "photo": "assets/labs/yongseok-oh.webp"},
    {"name": "Laboratory of Protein Biophysics", "detail": "Prof. Wookyung Yu", "group": "In DGIST", "photo": "assets/labs/wookyung-yu.webp"},
    {"name": "Neural Dynamics Laboratory", "detail": "Prof. Kwang Lee", "group": "In DGIST", "photo": "assets/labs/kwang-lee.webp"},
    {"name": "Laboratory of Environmental Biotechnology", "detail": "Prof. Sukkyoo Lee", "group": "In DGIST", "photo": "assets/labs/sukkyoo-lee.webp"},
    {"name": "Laboratory of Affective Neuroscience", "detail": "Prof. Hyosang Lee", "group": "In DGIST", "photo": "assets/labs/hyosang-lee.webp"},
    {"name": "Laboratory of Neurodegenerative Diseases and Aging", "detail": "Prof. Sungbae Lee", "group": "In DGIST", "photo": "assets/labs/sungbae-lee.webp"},
    {"name": "Laboratory of Axon Regeneration and Degeneration", "detail": "Prof. Yongcheol Cho", "group": "In DGIST", "photo": "assets/labs/yongcheol-cho.webp"},
    {"name": "Laboratory of Structural Learning and Neuromodulation", "detail": "Prof. Jungho Hyun", "group": "In DGIST", "photo": "assets/labs/jungho-hyun.webp"},
    {"name": "Laboratory of Animal Behavior and Circadian rhythm", "detail": "Prof. Hankyung Choe", "group": "In DGIST", "photo": "assets/labs/hankyung-choe.webp"},
    {"name": "Optical Neurophysiology Laboratory", "detail": "Prof. Pojeong Park", "group": "In DGIST", "photo": "assets/labs/pojeong-park.webp"},
    {"name": "Laboratory of Membrane Protein and Structural Cell Biology", "detail": "Prof. Hanbin Jeong", "group": "In DGIST", "photo": "assets/labs/hanbin-jeong.webp"},
    {"name": "Behavioral Neuroepigenetics Laboratory", "detail": "Prof. Jawook Koo", "group": "In KBRI"},
    {"name": "Neurophysiology Laboratory", "detail": "Prof. Jongcheol Rah", "group": "In KBRI"},
    {"name": "Cognitive Behavioral Neuroscience Laboratory", "detail": "Prof. Satoshi Kojima", "group": "In KBRI"},
    {"name": "Ion Channel Biophysics Laboratory", "detail": "Prof. Hyunho Lim", "group": "In KBRI"},
    {"name": "Neurodegenerative Disease Laboratory", "detail": "Prof. Hyangsook Hoe", "group": "In KBRI"},
    {"name": "Neuro-immunology Laboratory", "detail": "Prof. Dogeun Kim", "group": "In KBRI"},
    {"name": "Neural Regeneration Laboratory", "detail": "Prof. Yoichi Kosodo", "group": "In KBRI"}
  ],
  // 운영위원회: 분과마다 members 목록. role: "Head"는 분과장, photo는 assets/committee/ 안의 사진
  committee: [
    {"name": "Student Representative", "members": [
      {"name": "Jimin Lee", "photo": "assets/committee/jimin-lee.webp"}
    ]},
    {"name": "Academic Affairs Committee", "members": [
      {"name": "Hyo Won Kim", "role": "Head", "photo": "assets/committee/hyo-won-kim.webp"},
      {"name": "Sangsoo Jeon", "photo": "assets/committee/sangsoo-jeon.webp"},
      {"name": "Hyeon Chang Ju", "photo": "assets/committee/hyeon-chang-ju.webp"},
      {"name": "Hasolbi Park", "photo": "assets/committee/hasolbi-park.webp"}
    ]},
    {"name": "Publications Committee", "members": [
      {"name": "Nayeong Kim", "role": "Head", "photo": "assets/committee/nayeong-kim.webp"},
      {"name": "Siheon Chae", "photo": "assets/committee/siheon-chae.webp"},
      {"name": "Jaehyuk Jeon", "photo": "assets/committee/jaehyuk-jeon.webp"},
      {"name": "Woo Chan Jeong", "photo": "assets/committee/woo-chan-jeong.webp"},
      {"name": "Eunseon Jun", "photo": "assets/committee/eunseon-jun.webp"},
      {"name": "Taeyeong Kim", "photo": "assets/committee/taeyeong-kim.webp"},
      {"name": "Le Thi My Phuong", "photo": "assets/committee/le-thi-my-phuong.webp"},
      {"name": "Gawon Lee", "photo": "assets/committee/gawon-lee.webp"},
      {"name": "Jinhui Lee", "photo": "assets/committee/jinhui-lee.webp"},
      {"name": "Seom Lee", "photo": "assets/committee/seom-lee.webp"}
    ]},
    {"name": "Budget Committee", "members": [
      {"name": "Yeon-I Jeong", "role": "Head", "photo": "assets/committee/yeon-i-jeong.webp"},
      {"name": "Sohye Kim", "photo": "assets/committee/sohye-kim.webp"},
      {"name": "Wonkeon Koo", "photo": "assets/committee/wonkeon-koo.webp"},
      {"name": "Suryeo Park", "photo": "assets/committee/suryeo-park.webp"}
    ]},
    {"name": "Planning and Progress Committee", "members": [
      {"name": "Hanseon Kim", "role": "Head", "photo": "assets/committee/hanseon-kim.webp"},
      {"name": "Yujeong Jeong", "photo": "assets/committee/yujeong-jeong.webp"},
      {"name": "Seoin Kim", "photo": "assets/committee/seoin-kim.webp"},
      {"name": "Sowon Kim", "photo": "assets/committee/sowon-kim.webp"},
      {"name": "Taehyeon Kim", "photo": "assets/committee/taehyeon-kim.webp"},
      {"name": "A-Hyeon Lee", "photo": "assets/committee/a-hyeon-lee.webp"},
      {"name": "Ja Eun Lee", "photo": "assets/committee/ja-eun-lee.webp"},
      {"name": "Yeim Lee", "photo": "assets/committee/yeim-lee.webp"},
      {"name": "Sangmin Park", "photo": "assets/committee/sangmin-park.webp"},
      {"name": "Sujin Shin", "photo": "assets/committee/sujin-shin.webp"},
      {"name": "Hyejin Song", "photo": "assets/committee/hyejin-song.webp"},
      {"name": "Yena Song", "photo": "assets/committee/ye-na-song.webp"}
    ]}
  ]
};
