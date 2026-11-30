import type { MedicineDbItem } from '../types';

export const MEDICINE_DATABASE: MedicineDbItem[] = [
  {
    id: 'cefuroxime',
    generic: 'Cefuroxime Axetil',
    brands: 'Zinnat, Kefox, Ceroxim',
    category: 'Antibiotics',
    strength: '500 mg',
    defaultIntervalHours: 12,
    defaultTablets: '1 tablet per dose (#14 tablets total)',
    defaultNote: 'Drink this every 12 hours after meals for 7 days',
    description:
      'Second-generation cephalosporin antibiotic used to treat bacterial respiratory, urinary tract (UTI), ear, sinus, and skin infections.',
    howItWorks:
      'Stops bacteria from building and repairing their protective cell walls, causing the infectious bacteria to break down and die.',
    examples:
      'Zinnat 500 mg tablet (1 tablet every 12 hours after breakfast and dinner for 7 days for UTI or sinusitis); Cefuroxime 250 mg/5 mL oral suspension for children.',
  },
  {
    id: 'amoxicillin',
    generic: 'Amoxicillin',
    brands: 'Himox, Amoxil, Pediamox',
    category: 'Antibiotics',
    strength: '500 mg',
    defaultIntervalHours: 8,
    defaultTablets: '1 capsule per dose (#21 capsules total)',
    defaultNote: 'Drink this every 8 hours for 7 days',
    description:
      'Penicillin-type antibiotic prescribed for bacterial throat, ear, dental, chest, and urinary tract infections.',
    howItWorks:
      'Binds to penicillin-binding proteins inside bacteria and blocks cell-wall synthesis, eliminating susceptible bacterial strains.',
    examples:
      'Himox 500 mg capsule (1 capsule every 8 hours for 7 days for bacterial tonsillitis or tooth abscess); Pediamox drops/suspension for pediatric ear infections.',
  },
  {
    id: 'co-amoxiclav',
    generic: 'Co-Amoxiclav',
    brands: 'Augmentin, Natravox, Amoclav',
    category: 'Antibiotics',
    strength: '625 mg',
    defaultIntervalHours: 12,
    defaultTablets: '1 tablet per dose (#14 tablets total)',
    defaultNote: 'Drink this every 12 hours at the start of a meal',
    description:
      'Broad-spectrum combination antibiotic (Amoxicillin + Clavulanic Acid) for sinusitis, pneumonia, bite wounds, and resistant bacterial infections.',
    howItWorks:
      'Amoxicillin destroys bacterial cell walls while Clavulanic Acid blocks beta-lactamase enzymes that bacteria use to resist standard antibiotics.',
    examples:
      'Augmentin 625 mg tablet (1 tablet every 12 hours with food for 7 days); Natravox 1 g tablet for severe lower respiratory tract infections.',
  },
  {
    id: 'azithromycin',
    generic: 'Azithromycin',
    brands: 'Zithromax, Azith, Zenix',
    category: 'Antibiotics',
    strength: '500 mg',
    defaultIntervalHours: 24,
    defaultTablets: '1 tablet per dose (#3 to #5 tablets total)',
    defaultNote: 'Drink this once a day (every 24 hours)',
    description:
      'Macrolide antibiotic prescribed for community-acquired pneumonia, bronchitis, throat infections, and certain skin infections.',
    howItWorks:
      'Binds to the 50S subunit of bacterial ribosomes to block protein synthesis, preventing bacteria from growing and multiplying.',
    examples:
      'Zithromax 500 mg tablet (1 tablet once daily for 3 to 5 days); Azith 200 mg/5 mL suspension.',
  },
  {
    id: 'ciprofloxacin',
    generic: 'Ciprofloxacin',
    brands: 'Ciprobay, Cipromet, Qinosyn',
    category: 'Antibiotics',
    strength: '500 mg',
    defaultIntervalHours: 12,
    defaultTablets: '1 tablet per dose (#10 to #14 tablets total)',
    defaultNote: 'Drink this every 12 hours with a full glass of water',
    description:
      'Fluoroquinolone antibiotic used for complicated urinary tract infections (UTI), kidney infections, and severe bacterial diarrhea.',
    howItWorks:
      'Inhibits bacterial DNA gyrase and topoisomerase IV enzymes, stopping bacteria from replicating and repairing their DNA.',
    examples:
      'Ciprobay 500 mg tablet (1 tablet every 12 hours for 5–7 days; avoid taking at the exact same time as milk, calcium, or antacids).',
  },
  {
    id: 'clindamycin',
    generic: 'Clindamycin',
    brands: 'Dalacin C, Clindal',
    category: 'Antibiotics',
    strength: '300 mg',
    defaultIntervalHours: 6,
    defaultTablets: '1 capsule per dose (#28 capsules total)',
    defaultNote: 'Drink this every 6 hours with a full glass of water',
    description:
      'Lincosamide antibiotic commonly prescribed for severe dental abscesses, skin/soft tissue infections, and bone infections.',
    howItWorks:
      'Suppresses bacterial protein synthesis by binding to the 50S ribosomal subunit, halting bacterial growth in deep tissues.',
    examples:
      'Dalacin C 300 mg capsule (1 capsule every 6 hours for 7 days after dental surgery or for skin cellulitis).',
  },
  {
    id: 'doxycycline',
    generic: 'Doxycycline',
    brands: 'Vibramycin, Doryx',
    category: 'Antibiotics',
    strength: '100 mg',
    defaultIntervalHours: 12,
    defaultTablets: '1 capsule per dose (#14 capsules total)',
    defaultNote: 'Drink this every 12 hours with food and stay upright for 30 mins',
    description:
      'Tetracycline antibiotic used for respiratory infections, moderate-to-severe acne, and leptospirosis prophylaxis/treatment.',
    howItWorks:
      'Binds to the 30S bacterial ribosomal subunit to block aminoacyl-tRNA attachment, stopping bacterial protein production.',
    examples:
      'Vibramycin 100 mg capsule (1 capsule every 12 hours for 7 days; for floodwater leptospirosis prevention, 200 mg single dose as directed by a doctor).',
  },
  {
    id: 'metronidazole',
    generic: 'Metronidazole',
    brands: 'Flagyl, Rodazid',
    category: 'Antibiotics',
    strength: '500 mg',
    defaultIntervalHours: 8,
    defaultTablets: '1 tablet per dose (#21 tablets total)',
    defaultNote: 'Drink this every 8 hours after meals (avoid alcohol)',
    description:
      'Antibiotic and antiprotozoal medication for amoebiasis, anaerobic dental infections, and abdominal bacterial infections.',
    howItWorks:
      'Enters anaerobic bacteria and protozoa and forms reactive intermediates that break DNA strands, rapidly killing the organism.',
    examples:
      'Flagyl 500 mg tablet (1 tablet every 8 hours for 7 days for intestinal amoebiasis or anaerobic gum infection).',
  },
  {
    id: 'paracetamol',
    generic: 'Paracetamol',
    brands: 'Biogesic, Tempra, Calpol',
    category: 'Pain & Fever',
    strength: '500 mg',
    defaultIntervalHours: 4,
    defaultTablets: '1 tablet per dose (#16 tablets total)',
    defaultNote: 'Drink this every 4 to 6 hours as needed for fever or pain',
    description:
      'Analgesic and antipyretic used to lower fever and relieve headache, toothache, muscle aches, and mild-to-moderate pain.',
    howItWorks:
      'Acts in the central nervous system to inhibit prostaglandin synthesis and regulate the hypothalamus heat-regulating center.',
    examples:
      'Biogesic 500 mg tablet (1 tablet every 4–6 hours when temperature is above 37.8°C; maximum 4,000 mg/8 tablets in 24 hours); Tempra syrup for kids.',
  },
  {
    id: 'ibuprofen',
    generic: 'Ibuprofen',
    brands: 'Medicol Advance, Advil, Motrin',
    category: 'Pain & Fever',
    strength: '400 mg',
    defaultIntervalHours: 6,
    defaultTablets: '1 capsule per dose',
    defaultNote: 'Drink this every 6 to 8 hours after meals for pain or swelling',
    description:
      'Non-steroidal anti-inflammatory drug (NSAID) for migraine, menstrual cramps, dental pain, sprains, and high fever.',
    howItWorks:
      'Blocks COX-1 and COX-2 enzymes throughout the body, reducing inflammatory prostaglandins that cause swelling, pain, and fever.',
    examples:
      'Medicol Advance 400 mg softgel or Advil 200 mg (1 capsule every 6–8 hours with food to protect the stomach lining).',
  },
  {
    id: 'ibuprofen-paracetamol',
    generic: 'Ibuprofen + Paracetamol',
    brands: 'Alaxan FR',
    category: 'Pain & Fever',
    strength: '200 mg / 325 mg',
    defaultIntervalHours: 6,
    defaultTablets: '1 capsule per dose',
    defaultNote: 'Drink this every 6 hours after meals as needed for body pain',
    description:
      'Dual-action pain reliever combining an anti-inflammatory (Ibuprofen) and central analgesic (Paracetamol) for muscular and joint pain.',
    howItWorks:
      'Ibuprofen reduces localized tissue inflammation at the pain site while Paracetamol blocks pain signals in the brain.',
    examples:
      'Alaxan FR capsule (1 capsule every 6 hours after eating for tension headache, backache, sprain, or toothache).',
  },
  {
    id: 'mefenamic-acid',
    generic: 'Mefenamic Acid',
    brands: 'Ponstan, Dolfenal, Gardan',
    category: 'Pain & Fever',
    strength: '500 mg',
    defaultIntervalHours: 8,
    defaultTablets: '1 tablet per dose (#15 tablets total)',
    defaultNote: 'Drink this every 8 hours with meals for pain',
    description:
      'NSAID pain reliever specifically effective for menstrual cramps (dysmenorrhea), post-extraction tooth pain, and post-operative pain.',
    howItWorks:
      'Inhibits cyclooxygenase (COX) enzymes and blocks prostaglandin receptors, stopping uterine and tissue pain contractions.',
    examples:
      'Dolfenal 500 mg or Ponstan 500 mg tablet (1 tablet every 8 hours with food for up to 5 days).',
  },
  {
    id: 'celecoxib',
    generic: 'Celecoxib',
    brands: 'Celebrex, Coxx',
    category: 'Pain & Fever',
    strength: '200 mg',
    defaultIntervalHours: 12,
    defaultTablets: '1 capsule per dose (#10 capsules total)',
    defaultNote: 'Drink this every 12 to 24 hours with a full glass of water',
    description:
      'Selective COX-2 anti-inflammatory medicine used for osteoarthritis, rheumatoid arthritis, gout flares, and acute musculoskeletal pain.',
    howItWorks:
      'Selectively blocks the COX-2 inflammation enzyme while sparing stomach-protective COX-1 prostaglandins, reducing joint swelling with less stomach irritation.',
    examples:
      'Celebrex 200 mg capsule (1 capsule once or twice daily for knee arthritis, lower back pain, or post-injury inflammation).',
  },
  {
    id: 'tramadol-paracetamol',
    generic: 'Tramadol + Paracetamol',
    brands: 'Dolcet, Algesia',
    category: 'Pain & Fever',
    strength: '37.5 mg / 325 mg',
    defaultIntervalHours: 6,
    defaultTablets: '1 tablet per dose (#10 tablets total)',
    defaultNote: 'Drink this every 6 hours as needed for severe pain (may cause drowsiness)',
    description:
      'Prescription combination analgesic for moderate-to-severe acute, post-surgical, or injury-related pain.',
    howItWorks:
      'Tramadol binds to mu-opioid receptors and inhibits serotonin/norepinephrine reuptake while Paracetamol boosts central pain relief.',
    examples:
      'Dolcet 37.5 mg/325 mg tablet (1 tablet every 6 hours as needed; do not drive or operate machinery if drowsy).',
  },
  {
    id: 'cetirizine',
    generic: 'Cetirizine',
    brands: 'Virlix, Alnix, Zyrtec',
    category: 'Respiratory & Allergy',
    strength: '10 mg',
    defaultIntervalHours: 24,
    defaultTablets: '1 tablet per dose (#10 tablets total)',
    defaultNote: 'Drink this once a day (every 24 hours), preferably in the evening',
    description:
      'Second-generation antihistamine for allergic rhinitis, sneezing, watery eyes, runny nose, and itchy skin hives (urticaria).',
    howItWorks:
      'Selectively blocks peripheral H1 histamine receptors so histamine released during an allergic reaction cannot trigger itching or sneezing.',
    examples:
      'Virlix 10 mg or Alnix 10 mg tablet (1 tablet once daily at bedtime for dust allergy, hay fever, or skin rashes).',
  },
  {
    id: 'loratadine',
    generic: 'Loratadine',
    brands: 'Claritin, Allerta, Loratyne',
    category: 'Respiratory & Allergy',
    strength: '10 mg',
    defaultIntervalHours: 24,
    defaultTablets: '1 tablet per dose',
    defaultNote: 'Drink this once a day (every 24 hours)',
    description:
      'Non-drowsy daytime antihistamine that relieves sneezing, itchy throat, runny nose, and allergic skin reactions.',
    howItWorks:
      'Blocks peripheral H1 histamine receptors without crossing the blood-brain barrier significantly, preventing allergic symptoms without sleepiness.',
    examples:
      'Claritin 10 mg or Allerta 10 mg tablet (1 tablet once daily in the morning for daytime allergy control).',
  },
  {
    id: 'salbutamol',
    generic: 'Salbutamol',
    brands: 'Ventolin, Asmalin, Librentin',
    category: 'Respiratory & Allergy',
    strength: '2 mg / 100 mcg',
    defaultIntervalHours: 8,
    defaultTablets: '1 tablet (or 2 inhaler puffs) per dose',
    defaultNote: 'Drink this every 8 hours (or inhale 2 puffs as needed for wheezing)',
    description:
      'Short-acting bronchodilator (reliever) used to open tight airways during asthma attacks, bronchitis, and wheezing.',
    howItWorks:
      'Stimulates beta-2 adrenergic receptors in bronchial smooth muscle, rapidly relaxing tightened airways within minutes.',
    examples:
      'Ventolin Evohaler 100 mcg (2 puffs every 4–6 hours as needed for shortness of breath) or Asmalin 2 mg tablet 3 times daily.',
  },
  {
    id: 'montelukast',
    generic: 'Montelukast',
    brands: 'Singulair, Montiget, Kast',
    category: 'Respiratory & Allergy',
    strength: '10 mg',
    defaultIntervalHours: 24,
    defaultTablets: '1 tablet per dose (#30 tablets total)',
    defaultNote: 'Drink this once a day in the evening',
    description:
      'Daily maintenance leukotriene blocker used to prevent asthma flare-ups and control year-round allergic rhinitis.',
    howItWorks:
      'Blocks leukotriene D4 receptors in the lungs and nasal passages, reducing airway swelling, mucus production, and bronchoconstriction.',
    examples:
      'Singulair 10 mg tablet (1 tablet every evening for ongoing asthma prevention; not for sudden acute asthma attacks).',
  },
  {
    id: 'lagundi',
    generic: 'Lagundi (Vitex negundo L.)',
    brands: 'Ascof, Plemex',
    category: 'Respiratory & Allergy',
    strength: '600 mg',
    defaultIntervalHours: 8,
    defaultTablets: '1 tablet per dose (#15 tablets total)',
    defaultNote: 'Drink this every 8 hours (3 times a day) for cough',
    description:
      'DOH-approved herbal medicine for mild-to-moderate cough, bronchitis, and mild bronchospasm.',
    howItWorks:
      'Natural chrysoplenol-D and vitexin compounds relax bronchial smooth muscles and help clear airway irritation.',
    examples:
      'Ascof Forte 600 mg tablet (1 tablet 3 times a day for 5–7 days) or Plemex 300 mg/5 mL syrup.',
  },
  {
    id: 'carbocisteine',
    generic: 'Carbocisteine',
    brands: 'Solmux, Loviscol',
    category: 'Respiratory & Allergy',
    strength: '500 mg',
    defaultIntervalHours: 8,
    defaultTablets: '1 capsule per dose (#15 capsules total)',
    defaultNote: 'Drink this every 8 hours with plenty of water to loosen phlegm',
    description:
      'Mucolytic expectorant medicine that breaks down thick, sticky phlegm in wet/productive coughs.',
    howItWorks:
      'Alters the structure of mucin glycoproteins in airway secretions, making thick mucus thinner and much easier to cough out.',
    examples:
      'Solmux 500 mg capsule (1 capsule every 8 hours; drink extra water throughout the day to help clear mucus).',
  },
  {
    id: 'cold-flu-combo',
    generic: 'Phenylephrine + Chlorphenamine + Paracetamol',
    brands: 'Neozep Forte, Bioflu, Decolgen',
    category: 'Respiratory & Allergy',
    strength: '10 mg / 2 mg / 500 mg',
    defaultIntervalHours: 6,
    defaultTablets: '1 tablet per dose',
    defaultNote: 'Drink this every 6 hours for clogged nose, colds, and flu',
    description:
      'Multi-symptom cold and flu tablet for nasal congestion, sneezing, runny nose, body aches, and fever.',
    howItWorks:
      'Phenylephrine shrinks swollen nasal blood vessels, Chlorphenamine stops sneezing/runny nose, and Paracetamol relieves fever and headache.',
    examples:
      'Bioflu or Neozep Forte tablet (1 tablet every 6 hours as needed; may cause mild drowsiness).',
  },
  {
    id: 'omeprazole',
    generic: 'Omeprazole',
    brands: 'Losec, Omepron, Risek',
    category: 'Stomach & GI',
    strength: '20 mg',
    defaultIntervalHours: 24,
    defaultTablets: '1 capsule per dose (#14 capsules total)',
    defaultNote: 'Drink this once a day 30 minutes before breakfast',
    description:
      'Proton pump inhibitor (PPI) prescribed for acid reflux (GERD), hyperacidity, gastritis, and stomach ulcers.',
    howItWorks:
      'Blocks the H+/K+ ATPase proton pumps in stomach parietal cells, dramatically lowering stomach acid production for 24 hours.',
    examples:
      'Omepron 20 mg or Losec 20 mg capsule (swallow whole 30 minutes before morning meal for 14 days).',
  },
  {
    id: 'antacid-simethicone',
    generic: 'Aluminum + Magnesium Hydroxide + Simethicone',
    brands: 'Kremil-S, Maalox Plus',
    category: 'Stomach & GI',
    strength: '178 mg / 233 mg / 30 mg',
    defaultIntervalHours: 6,
    defaultTablets: '1 to 2 chewable tablets per dose',
    defaultNote: 'Chew 1 to 2 tablets 1 hour after meals and at bedtime',
    description:
      'Fast-acting chewable antacid and anti-gas tablet for heartburn, sour stomach, acid indigestion, and gas bloating.',
    howItWorks:
      'Aluminum and Magnesium Hydroxides directly neutralize existing stomach acid while Simethicone breaks up trapped gas bubbles.',
    examples:
      'Kremil-S chewable tablet (chew thoroughly 1 hour after meals whenever heartburn or hyperacidity strikes).',
  },
  {
    id: 'loperamide',
    generic: 'Loperamide',
    brands: 'Diatabs, Imodium',
    category: 'Stomach & GI',
    strength: '2 mg',
    defaultIntervalHours: 6,
    defaultTablets: '2 capsules initially, then 1 capsule after each loose stool',
    defaultNote: 'Drink after each loose bowel movement (Max 8 capsules/day)',
    description:
      'Anti-diarrheal medicine used to control sudden, non-infectious watery diarrhea and traveler’s diarrhea.',
    howItWorks:
      'Binds to intestinal opioid receptors to slow overly fast gut contractions, allowing the colon more time to absorb water and electrolytes.',
    examples:
      'Diatabs 2 mg capsule (take 2 capsules after first loose stool, then 1 after each subsequent loose stool; stop once stools firm up; pair with oral rehydration salts).',
  },
  {
    id: 'hyoscine',
    generic: 'Hyoscine-N-Butylbromide',
    brands: 'Buscopan',
    category: 'Stomach & GI',
    strength: '10 mg',
    defaultIntervalHours: 8,
    defaultTablets: '1 tablet per dose',
    defaultNote: 'Drink this every 8 hours as needed for stomach cramps',
    description:
      'Antispasmodic tablet that relieves painful abdominal cramps, intestinal colic, and irritable bowel spasms.',
    howItWorks:
      'Blocks muscarinic acetylcholine receptors on smooth muscle in the digestive tract, relaxing painful stomach and bowel spasms.',
    examples:
      'Buscopan 10 mg tablet (1 tablet 3 times a day as needed when experiencing sharp abdominal cramping).',
  },
  {
    id: 'sambong',
    generic: 'Sambong (Blumea balsamifera)',
    brands: 'Re-Leaf, Sambong Forte',
    category: 'Maintenance & Vitamins',
    strength: '500 mg',
    defaultIntervalHours: 8,
    defaultTablets: '1 tablet per dose (#15 tablets total)',
    defaultNote: 'Drink this every 8 hours (3 times a day) with plenty of water',
    description:
      'DOH-endorsed herbal diuretic and anti-urolithiasis medicine used to help dissolve kidney stones and relieve mild edema.',
    howItWorks:
      'Promotes natural urine flow (diuresis) and helps inhibit the crystallization and growth of calcium oxalate urinary stones.',
    examples:
      'Re-Leaf 500 mg tablet (1 tablet 3 times a day for kidney stone support alongside increased daily water intake).',
  },
  {
    id: 'losartan',
    generic: 'Losartan',
    brands: 'Cozaar, Lifezar, Losart',
    category: 'Maintenance & Vitamins',
    strength: '50 mg',
    defaultIntervalHours: 24,
    defaultTablets: '1 tablet per dose (#30 tablets total)',
    defaultNote: 'Drink this once a day (every 24 hours) at the same time daily',
    description:
      'Daily maintenance blood pressure medication (ARB) that controls hypertension and protects diabetic kidneys.',
    howItWorks:
      'Blocks Angiotensin II receptors on blood vessels so blood vessels stay relaxed and widened, lowering blood pressure smoothly.',
    examples:
      'Lifezar 50 mg or Cozaar 50 mg tablet (1 tablet every morning; do not skip doses even when feeling well).',
  },
  {
    id: 'amlodipine',
    generic: 'Amlodipine',
    brands: 'Norvasc, Amlodin, Vasodil',
    category: 'Maintenance & Vitamins',
    strength: '5 mg',
    defaultIntervalHours: 24,
    defaultTablets: '1 tablet per dose (#30 tablets total)',
    defaultNote: 'Drink this once a day (every 24 hours)',
    description:
      'Calcium channel blocker maintenance tablet taken daily to lower high blood pressure and prevent chest angina.',
    howItWorks:
      'Relaxes arterial smooth muscle by regulating calcium influx into vascular cells, improving blood flow and lowering cardiac workload.',
    examples:
      'Norvasc 5 mg or Amlodin 5 mg tablet (1 tablet once daily; check blood pressure regularly).',
  },
  {
    id: 'metformin',
    generic: 'Metformin',
    brands: 'Glucophage, Diabetmin',
    category: 'Maintenance & Vitamins',
    strength: '500 mg',
    defaultIntervalHours: 12,
    defaultTablets: '1 tablet per dose (#60 tablets total)',
    defaultNote: 'Drink this every 12 hours with meals to avoid stomach upset',
    description:
      'First-line oral maintenance medication for Type 2 Diabetes that keeps blood glucose levels within target range.',
    howItWorks:
      'Reduces excess glucose production by the liver and improves insulin sensitivity in muscle cells without causing low blood sugar on its own.',
    examples:
      'Glucophage 500 mg tablet (1 tablet with breakfast and 1 tablet with dinner).',
  },
  {
    id: 'atorvastatin',
    generic: 'Atorvastatin',
    brands: 'Lipitor, Atorvin',
    category: 'Maintenance & Vitamins',
    strength: '20 mg',
    defaultIntervalHours: 24,
    defaultTablets: '1 tablet per dose (#30 tablets total)',
    defaultNote: 'Drink this once a day in the evening',
    description:
      'Cholesterol-lowering statin tablet taken daily to lower LDL ("bad") cholesterol and triglycerides and prevent heart attack or stroke.',
    howItWorks:
      'Inhibits the HMG-CoA reductase enzyme in the liver, slowing cholesterol production and increasing LDL clearance from the bloodstream.',
    examples:
      'Lipitor 20 mg or Atorvin 20 mg tablet (1 tablet once daily at night).',
  },
  {
    id: 'ascorbic-acid',
    generic: 'Ascorbic Acid (Vitamin C + Zinc)',
    brands: 'ImmunPro, Cecon, Poten-Cee',
    category: 'Maintenance & Vitamins',
    strength: '500 mg',
    defaultIntervalHours: 24,
    defaultTablets: '1 tablet per dose (#30 tablets total)',
    defaultNote: 'Drink this once a day after a meal',
    description:
      'Daily antioxidant and immune support supplement for cellular defense, tissue healing, and recovery from colds.',
    howItWorks:
      'Supports white blood cell function, collagen synthesis, and neutralization of oxidative free radicals.',
    examples:
      'ImmunPro tablet or Poten-Cee 500 mg capsule (1 tablet once daily after breakfast).',
  },
  {
    id: 'vitamin-b-complex',
    generic: 'Vitamin B1 + B6 + B12',
    brands: 'Neurobion, Pharex B-Complex',
    category: 'Maintenance & Vitamins',
    strength: '100 mg / 200 mg / 200 mcg',
    defaultIntervalHours: 24,
    defaultTablets: '1 tablet per dose (#30 tablets total)',
    defaultNote: 'Drink this once a day after a meal',
    description:
      'Neurotropic B-complex vitamin supplement that supports nerve health and relieves tingling, pins-and-needles, or hand/foot numbness.',
    howItWorks:
      'Nourishes nerve fibers, supports myelin sheath repair, and assists cellular energy metabolism in the nervous system.',
    examples:
      'Neurobion tablet (1 tablet once daily with a glass of water).',
  },
];
