/* 확정된 정보만 입력하세요. 사용 방법과 항목 예시는 README.md를 참고하세요.
   ※ 지금은 임시 데이터입니다.
      - 시간표·기조강연 연사·Rewarded Talk 발표자: 15회 최종 스케줄표 기준 (2027-01-14, 제목 "Title"은 아직 미정)
      - 구두발표: 15회는 4명(오전 1·2, 오후 3·4), 발표자 미정 → 1~3은 2025(14회) 프로그램북 내용, 4는 빈 자리 / 포스터, 연구실, 위원회: 2025 프로그램북 / 플래시 토크: 2024(13회) Student Session
      - Rewarded Talk 2·3(Harin Kim, Byeongchan Kim)의 제목·초록: 같은 발표자의 2025 포스터 제목을 임시로 사용
      - 시상 부문, 경품: 2024 프로그램북을 참고한 임시 항목
      실제 정보로 바꾼 뒤 draft 줄을 지우면 상단의 "임시 데이터" 안내가 사라집니다. */
window.SYMPOSIUM = {
  draft: "Draft data. The schedule follows the final 15th program; talk titles, abstracts and other details are placeholders from previous program books (2024, 2025).",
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
    {"time": "11:10–11:40", "type": "oral", "title": "Student Oral Presentation", "talks": [{"label": "Student Oral Presentation 1", "ref": "oral-01", "title": "Overview of the Neurometabolism Lab and Insights into the Synergistic Anti-obesity Effects of Threonic Acid Combined with Intermittent Fasting", "speaker": "Sungjoon Oh", "affiliation": "Laboratory of Neuro-Metabolism"}, {"label": "Student Oral Presentation 2", "ref": "oral-02", "title": "Stage-Specific Synaptic Plasticity Alterations and Therapeutic Targets in the MAM Model of Schizophrenia", "speaker": "Byungsoo Kim", "affiliation": "Laboratory of Structural Learning and Neuromodulation"}]},
    {"time": "11:40–11:50", "type": "photo", "title": "Photo Time"},
    {"time": "11:50–13:30", "type": "lunch", "title": "Lunch Time & Poster Session", "ref": "posters"},
    {"time": "13:30–14:00", "type": "keynote", "title": "Keynote Lecture 2", "speaker": "Prof. Hanbin Jeong", "affiliation": "DGIST", "ref": "keynote-02"},
    {"time": "14:00–14:30", "type": "oral", "title": "Student Oral Presentation", "talks": [{"label": "Student Oral Presentation 3", "ref": "oral-03", "title": "Stable olfactory receptor activation across odor complexity", "speaker": "Minseok Kim", "affiliation": "Laboratory of Animal Behavior and Circadian rhythm"}, {"label": "Student Oral Presentation 4", "ref": "oral-04", "title": "", "speaker": "", "affiliation": ""}]},
    {"time": "14:30–14:40", "type": "coffee", "title": "Coffee Break"},
    {"time": "14:40–16:00", "type": "flash", "title": "Flash Talk", "ref": "flash"},
    {"time": "16:00–16:45", "type": "rewarded", "title": "Rewarded Talk", "talks": [{"label": "Rewarded Talk 1", "ref": "rewarded-01", "title": "", "speaker": "Jimin Kim", "affiliation": "DGIST"}, {"label": "Rewarded Talk 2", "ref": "rewarded-02", "title": "Cell-type and regional role of core clock gene, Bmal1, in sleep homeostasis", "speaker": "Harin Kim", "affiliation": "DGIST"}, {"label": "Rewarded Talk 3", "ref": "rewarded-03", "title": "Slitrk paralogs configure excitatory synaptic specificity via different extracellular and intracellular mechanisms", "speaker": "Byeongchan Kim", "affiliation": "DGIST"}]},
    {"time": "16:45–16:55", "type": "award", "title": "Award Ceremony", "speaker": "Prof. Myungin Baek", "affiliation": "Department of BS, DGIST", "ref": "awards"},
    {"time": "16:55–17:05", "type": "closing", "title": "Closing Remarks"},
    {"time": "17:05–18:00", "type": "social", "title": "Team-Building Activity"}
  ],
  keynote: [
    {"number": "01", "title": "", "speaker": "Prof. Hyungju Park", "affiliation": "KBRI", "time": "10:40"},
    {"number": "02", "title": "", "speaker": "Prof. Hanbin Jeong", "affiliation": "DGIST", "time": "13:30"}
  ],
  oral: [
    {"number": "01", "title": "Overview of the Neurometabolism Lab and Insights into the Synergistic Anti-obesity Effects of Threonic Acid Combined with Intermittent Fasting", "speaker": "Sungjoon Oh", "affiliation": "Laboratory of Neuro-Metabolism", "abstract": "The Neurometabolism Lab, led by Professor Eunkyoung Kim, investigates how nutrient signals, metabolic hormones, and hypothalamic circuits coordinate the neural regulation of energy homeostasis. Our research encompasses brain–periphery metabolic communication, target discovery for appetite regulation, and metabolomics-driven mapping of metabolic pathways to guide diagnosis and therapy for metabolic diseases such as obesity. In this presentation, I introduce our lab’s research focus and highlight recent findings on a metabolite–based combinatorial approach for obesity treatment. We demonstrated that combining intermittent fasting (IF) with threonic acid (TA), a vitamin C-derived metabolite, led to greater reductions in body weight and food intake, along with enhanced energy expenditure and improved glycemic control in diet-induced obese mice compared with either intervention alone. These metabolic benefits were associated with the anorexigenic role of TA in reversing the fasting-induced upregulation of the hypothalamic orexigenic neuropeptides NPY and AGRP. Collectively, our findings suggest that the IF–TA combination represents a promising strategy to improve the therapeutic efficacy of obesity treatment."},
    {"number": "02", "title": "Stage-Specific Synaptic Plasticity Alterations and Therapeutic Targets in the MAM Model of Schizophrenia", "speaker": "Byungsoo Kim", "affiliation": "Laboratory of Structural Learning and Neuromodulation", "abstract": "Schizophrenia is a severe psychiatric disorder in which current treatments mainly improve positive symptoms while leaving negative and cognitive deficits largely unresolved. The illness progresses through prodromal, active, and chronic stages, yet how circuit-level changes evolve across these stages remains unclear. Using the methylazoxymethanol acetate (MAM) neurodevelopmental mouse model, we will longitudinally profile behavior across disease stages, focusing on phenotypes relevant to positive and negative symptoms. In parallel, we will assess age-dependent changes in hippocampal synaptic plasticity (LTP/LTD) and neuronal excitability. We propose that distinct patterns of hippocampal dysfunction will emerge at each stage and correlate with specific behavioral abnormalities, defining critical windows of vulnerability. Based on these stage-specific signatures, we will test targeted pharmacological interventions to normalize circuit function. This work aims to identify stage-dependent biomarkers and therapeutic windows, providing a mechanistic framework for precision, temporally targeted interventions in schizophrenia."},
    {"number": "03", "title": "Stable olfactory receptor activation across odor complexity", "speaker": "Minseok Kim", "affiliation": "Laboratory of Animal Behavior and Circadian rhythm", "abstract": "Mechanisms underlying single odorant activation of specific olfactory receptors are well understood. However, how the olfactory system processes complex odor mixtures at the receptor level remains unclear. This study examined olfactory receptor activation patterns across odor complexities using phosphoTRAP analysis. For most mixtures, receptor activation patterns closely matched the linear sum of individual component responses. However, distinct receptor sets display non-linear responses unexplained by linear models. Mixture responses were generally located between component responses and often aligned with linear predictions, though some deviations indicated non-linear interactions. Total activated receptors remained relatively constant regardless of odor complexity, suggesting efficient coding that prevented receptor saturation as odorant components increased. These findings provide receptor-level evidence that the olfactory system encodes complex odors primarily through linear integration of receptor activity, with added specificity from non-linear responses in limited receptors, advancing understanding of how the olfactory system normalizes receptor activation in response to natural odors."},
    {"number": "04", "title": "", "speaker": "", "affiliation": ""}
  ],
  posters: [
    {"number": "P01", "title": "Social dominance shapes motivation and cognitive flexibility in mice", "speaker": "Yujeong Jeong", "affiliation": "Laboratory of Structural Learning and Neuromodulation"},
    {"number": "P02", "title": "Anterior claustrum dopamine D1 receptor confers resilience to helpless behavior via stress relief", "speaker": "Junseop Lee", "affiliation": "Laboratory of Molecular Psychiatry"},
    {"number": "P03", "title": "Cell-type and regional role of core clock gene, Bmal1, in sleep homeostasis", "speaker": "Harin Kim", "affiliation": "Laboratory of Animal Behavior and Circadian rhythm"},
    {"number": "P04", "title": "Molecular basis of PIP2 regulations in L-type Cav1.2 channel", "speaker": "Soohyeon Bae", "affiliation": "Laboratory of Brain Signal and Synapse Research"},
    {"number": "P05", "title": "Proprioceptive Sensory-Driven Mechanisms Shape Clarke’s Column Development", "speaker": "Injun Song", "affiliation": "Laboratory of Locomotor Neurocircuit"},
    {"number": "P06", "title": "Neuromodulatory Action of Serotonin in Reciprocally Connected Pyramidal and Parvalbumin-expressing (fast-spiking) Interneurons in Mouse Prefrontal Cortex", "speaker": "Hasolbe Park", "affiliation": "Laboratory of Synapse and Circuits Dynamics"},
    {"number": "P07", "title": "Investigation of the roles of bradykinin receptor 1 in the pathogenesis of Alzheimer disease", "speaker": "Saehee Ha", "affiliation": "Laboratory of Neuronal Cell Death"},
    {"number": "P08", "title": "Slitrk paralogs configure excitatory synaptic specificity via different extracellular and intracellular mechanisms", "speaker": "Byeongchan Kim", "affiliation": "Laboratory of Synapse Disorder"},
    {"number": "P09", "title": "Sequence-function relationship of intrinsically disordered protein regions revealed by statistical sequence coevolution analysis", "speaker": "Joongyu Heo", "affiliation": "Laboratory of Protein Biophysics"},
    {"number": "P10", "title": "Comprehensive Cell-Cell Communication Dynamics in Axonal Injury Transcriptomics using Generative Model", "speaker": "Sangmin Park", "affiliation": "Laboratory of Protein Biophysics"},
    {"number": "P11", "title": "High-Frequency Sonogenetics Enables Bidirectional Modulation of Striatal Circuits via Mechanosensitive Ion Channels", "speaker": "Eungyeong Cho", "affiliation": "Laboratory of Structural Learning and Neuromodulation"},
    {"number": "P12", "title": "Real-time Spectral Unmixing Photometry for High-Precision Measurement of Multiple Neural Signals", "speaker": "Hyowon Kim", "affiliation": "Laboratory of Neural Dynamics"},
    {"number": "P13", "title": "Identification of Polystyrene-Degrading Bacteria in the Human Gut", "speaker": "Eunkyo Lee", "affiliation": "Laboratory of Environmental Biotechnology"}
  ],
  flash: [
    {"number": "01", "title": "Serpina1e Mediates the Exercise-Induced Enhancement of Hippocampal Memory", "speaker": "Hyunyoung Kim", "affiliation": "Molecular NeuroBiology Lab, KBRI", "abstract": "The exercise-induced enhancement of learning and memory is thought to be regulated by body–brain interactions via secretory proteins in the blood plasma. Given the prominent role that skeletal muscle plays during exercise, the beneficial effects of exercise on cognitive functions appear to be mediated by muscle-derived secretory factors including myokines. However, the specific myokines that exert beneficial effects on cognitive functions remain elucidated. Here, we reveal that a novel myokine, Serpina1e, acts as a molecular mediator that directly supports long-term memory formation in the hippocampus. Using an in vivo myokine-labeling mouse model, proteomic analysis revealed that the Serpina1 family of proteins are the myokines whose levels increased the most in plasma after chronic aerobic exercise for 4 weeks. Systemic delivery of recombinant Serpina1e into sedentary mice was sufficient for reproducing the beneficial effect of exercise on hippocampus-associated cognitive functions. Moreover, plasma Serpina1e can cross the blood–cerebral spinal fluid (CSF) barrier and blood–brain barrier to reach the brain, thereby influencing hippocampal function. Indeed, an increase in the plasma level of Serpina1e promoted hippocampal neurogenesis, increased the levels of brain-derived neurotrophic factor (BDNF) and induced neurite growth. Our findings reveal that Serpina1e is a myokine that migrates to the brain and mediates exercise-induced memory enhancement by triggering neurotrophic growth signaling in the hippocampus. This discovery elucidates the molecular mechanisms underlying the beneficial effects of exercise on cognitive function and may have implications for the development of novel therapeutic interventions for alleviating cognitive disorders."},
    {"number": "02", "title": "Morphological Cell Pattern in Penumbral Area in Neonatal Stroke", "speaker": "Indra Gendenpeljee", "affiliation": "Molecular Aging and Developmental Disease Lab, KBRI", "abstract": "Neonatal stroke is a significant cause of mortality, severe developmental delays, spastic cerebral palsy, and cognitive impairment. Despite the developing brain’s plasticity and self-repair mechanism, neonatal brain injury can develop lifelong motor and cognitive deficits, and yet there is no effective treatment. The penumbra is the reversibly injured zone surrounding the ischemic core, with depleted electrical activity but preserved ion channels due to hypoperfusion, which makes it a target for the treatment. Penumbra has been studied in different aspects such as a diagnostic target, treatment target for neuroplasticity, neuroprotection, and neurorepair, but still cellular and molecular mechanisms remain elusive. In this study, we compared a model of neonatal stroke (tfMCAO, transient filament middle cerebral artery occlusion) with neonatal hypoxic-ischemic brain injury (RVM, Rice-Vannucci model of unilateral carotid ligation and 1.5h of hypoxia). Stroke was induced in postnatal day 7 or 9 mice and sacrificed in time frames 4 or 6h after the procedure to determine the appropriate model. Infarction was validated by cresyl violet staining. Our findings indicated that the most reproducible focal infarction with a lesser mortality rate were at 4h postnatal day 7 mice with stroke induced by the tfMCAo. By immunostaining, we obtained an expression profile of several cell markers in the ischemic core, penumbral, and intact areas. Cell proliferation and apoptotic markers were expressed in penumbral area as well. Noticeably, we observed positive progenitor cell markers in the penumbral area compared to the ischemic core and the intact area. Our study demonstrates that the identification of the positive progenitor cell markers in the penumbral area will be valuable for investigating the function of dynamics, response to injury, and self-regeneration potential within the neonatal brain, which can give new insight into the pathological mechanism different from adult brain, and further, it could give a new approach into the treatment of the neonatal stroke."},
    {"number": "03", "title": "A Human Telomerase Reverse Transcriptase-derived Peptide GV1001 Rescues Neurodegeneration in A Mouse Model of Alzheimer's Disease", "speaker": "Younghwan Lee", "affiliation": "Neuronal Cell Death Lab, DGIST", "abstract": "GV1001 is a peptide consisting of 16 amino acids derived from the catalytic subunit of human telomerase reverse transcriptase. A recent phase II clinical trial in Alzheimer disease (AD) patients showed that GV1001 effectively improved memory impairment with proven safety, leading to larger clinical trials. However, the mechanisms underlying therapeutic effects of GV1001 on AD remain elusive. Here, we report that GV1001 reduces amyloid plaque burden and rescues synaptic loss and memory deficits in 5xFAD mice by increasing microglial migration towards large amyloid plaques and amyloid β (Aβ) degradation. Through virtual target screening and docking simulation combined with peptide pulldown, we identified that bradykinin receptor 1 is the binding target of GV1001. Furthermore, we revealed that GV1001 facilitated microglial migration and Aβ phagocytosis in an MTORC2-dependent manner. Collectively, our work demonstrates the amyloidolytic effects and the relevant signaling mechanism of GV1001, suggesting GV1001 as a promising disease-modifying therapeutic agent for AD."},
    {"number": "04", "title": "Dysregulation of Dopamine D1 Receptor in The Anterior Claustrum Mediates Stress Susceptibility", "speaker": "Junseop Lee", "affiliation": "Molecular Psychiatry Lab, DGIST", "abstract": "Although adverse life events are major risk factors for major depressive disorder (MDD) an individual’s susceptibility to stress determines the precipitation of the mental illnesses. Despite crucial role of dopamine (DA) system in the MDD etiology, it remains unclear whether regulation pattern of dopamine receptor is causally linked to stress susceptibility. Our histological profiling reveals that inescapable stress exposure results in subregion-specific changes of dopamine D1 receptor (Drd1) expression in the learned helplessness model. As compared to naive or stress-resilient group, stress-susceptible mice exhibit reduced Drd1 expression prominently in the anterior claustrum (aCLA). Furthermore, Drd1 ablation enhances susceptibility to inescapable stress. Additionally, both stress susceptible and Drd1 silence display suppression of neural activation marker, c-fos expression. Our findings suggest that dysregulation of Drd1 in the aCLA is associated with stress-induced behavioral despair and provides a novel target for managing stress susceptibility."}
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
    {"name": "Laboratory of Neurobehavior and Neural Circuits", "detail": "Prof. Kyuhyung Kim", "group": "In DGIST"},
    {"name": "Laboratory of Brain Signal and Synapse Research", "detail": "Prof. Byungchang Suh", "group": "In DGIST"},
    {"name": "Laboratory of Synapse and Circuits Dynamics", "detail": "Prof. Meanhwan Kim", "group": "In DGIST"},
    {"name": "Laboratory of Neurometabolism", "detail": "Prof. Eunkyoung Kim", "group": "In DGIST"},
    {"name": "Locomotor Neurocircuit Laboratory", "detail": "Prof. Myungin Baek", "group": "In DGIST"},
    {"name": "Laboratory of Chemical Senses", "detail": "Prof. Cheil Moon", "group": "In DGIST"},
    {"name": "Synapse Disorder Laboratory", "detail": "Prof. Jiwon Um", "group": "In DGIST"},
    {"name": "Laboratory of Neuronal Cell Death", "detail": "Prof. Seongwoon Yu", "group": "In DGIST"},
    {"name": "Laboratory of Molecular Psychiatry", "detail": "Prof. Yongseok Oh", "group": "In DGIST"},
    {"name": "Laboratory of Protein Biophysics", "detail": "Prof. Wookyung Yu", "group": "In DGIST"},
    {"name": "Neural Dynamics Laboratory", "detail": "Prof. Kwang Lee", "group": "In DGIST"},
    {"name": "Laboratory of Environmental Biotechnology", "detail": "Prof. Sukkyoo Lee", "group": "In DGIST"},
    {"name": "Laboratory of Affective Neuroscience", "detail": "Prof. Hyosang Lee", "group": "In DGIST"},
    {"name": "Laboratory of Neurodegenerative Diseases and Aging", "detail": "Prof. Sungbae Lee", "group": "In DGIST"},
    {"name": "Laboratory of Axon Regeneration and Degeneration", "detail": "Prof. Yongcheol Cho", "group": "In DGIST"},
    {"name": "Laboratory of Structural Learning and Neuromodulation", "detail": "Prof. Jungho Hyun", "group": "In DGIST"},
    {"name": "Laboratory of Animal Behavior and Circadian rhythm", "detail": "Prof. Hankyung Choe", "group": "In DGIST"},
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
      {"name": "Ye-na Song", "photo": "assets/committee/ye-na-song.webp"}
    ]}
  ]
};
