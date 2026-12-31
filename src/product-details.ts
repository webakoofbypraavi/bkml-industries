export type ProductDetail = {
  synonyms: string[];
  formula: string;
  molecularWeight: string;
  description: string;
  specifications: Array<[string, string]>;
  applications: string[];
  sources: Array<{ label: string; url: string }>;
  confirmation: string;
};

const agreedPacking =
  "Packaging details and order quantities are available on request. Please contact our sales team for product-specific requirements.";
const agreedGrade = "Available as per agreed product specifications.";
const ref = (label: string, url: string) => ({ label, url });

export const productSummaries: Record<string, string> = {
  "1 Methyl Imidazole":
    "A nitrogen-containing imidazole used as a chemical intermediate and in selected catalyst and curing systems. Confirm the available grade and specification before ordering.",
  "2 Methyl Imidazole":
    "A methyl-substituted imidazole used in epoxy systems and chemical-intermediate manufacture. Grade and application suitability depend on the supplied specification.",
  "4 Methyl Imidazole":
    "A methyl-substituted imidazole used in specialty chemical synthesis. Confirm the required isomer, grade and intended-use suitability.",
  "2 Ethyl 4 Methyl Imidazole":
    "A substituted imidazole used as a curing accelerator in selected epoxy formulations. Confirm compatibility and grade-specific properties with the supplier.",
  "2,3 Xylidine":
    "An aromatic amine intermediate. Specify the 2,3-isomer by name and CAS number; confirm grade and assay before use.",
  "2,6 Xylidine":
    "An aromatic amine intermediate used in specialty chemical manufacture. Specify the 2,6-isomer and check the current product specification.",
  Xylene:
    "A mixed xylene solvent listing. Isomer ratios and other components vary by grade; request the current composition and SDS.",
  Toluene:
    "An aromatic solvent and chemical feedstock used in industrial processes. Confirm grade, purity and handling requirements before ordering.",
  "1,3,5 Trioxane":
    "A cyclic formaldehyde trimer supplied as a chemical intermediate. Confirm grade, assay and moisture limits against the product specification.",
  "Tetra Hydro Phthalic Anhydride (THPA)":
    "A cyclic anhydride used in selected resin systems. Commercial isomer profile and grade should be checked against supplier documents.",
  "Methyltetra Hydro Phthalic Anhydride (MTHPA)":
    "A methyl-substituted anhydride used as an epoxy curing agent. Confirm the commercial isomer profile and grade-specific properties.",
  "Hexahydro Phthalic Anhydride (HHPA)":
    "A cyclic anhydride used in selected epoxy and electrical-insulation resin systems. Confirm grade and commercial isomer profile.",
  "Lactic Acid":
    "A hydroxycarboxylic acid used in chemical and formulation processes. Confirm optical form, concentration and grade before ordering.",
  "PEG 200":
    "A low-molecular-weight polyethylene glycol with a distribution of chain lengths. The grade name indicates a nominal average molecular weight.",
  "PEG 400":
    "A polyethylene glycol grade with a distribution of chain lengths and a nominal average molecular weight near 400 g/mol.",
  "Spent Sulphuric Acid":
    "A variable-composition process stream; the listed CAS identifies sulfuric acid only. Composition and handling route require confirmation.",
  "Distilled Solvent":
    "A generic catalogue name, not a defined chemical. Confirm solvent identity, composition and specification before use.",
};

export const productDetails: Record<string, ProductDetail> = {
  "1 Methyl Imidazole": {
    synonyms: ["1-Methyl-1H-imidazole", "N-Methylimidazole", "1-MI"],
    formula: "C4H6N2",
    molecularWeight: "82.10 g/mol",
    description:
      "1-Methylimidazole is a nitrogen-containing five-membered heterocycle in which a methyl group is attached to the ring nitrogen. It is a polar, basic organic compound and is commonly handled as a liquid near room temperature; exact appearance and quality depend on the supplied grade. Its reactive imidazole ring makes it useful as a building block and process reagent in organic synthesis. Published references describe uses in pharmaceutical and agrochemical intermediates, dyes, ion-exchange materials, ionic-liquid chemistry, polyurethane catalysis and epoxy curing systems. These are established general uses of the chemical and do not represent a claim about BKML's supplied grade or intended customer application. Ask BKML to confirm the offered grade, current specification, handling requirements and suitability for the proposed process before ordering.",
    specifications: [
      ["Chemical name", "1-Methyl-1H-imidazole"],
      ["CAS number", "616-47-7"],
      ["Molecular formula", "C4H6N2"],
      ["Molecular weight", "82.10 g/mol"],
      ["Physical state", "Liquid near room temperature (reference substance)"],
      ["Assay / purity", agreedGrade],
      ["Grade", agreedGrade],
    ],
    applications: [
      "Organic synthesis reagent and intermediate",
      "Preparation of imidazolium ionic liquids and related compounds",
      "Chemical and pharmaceutical intermediate use",
      "Catalyst or curing component in selected polyurethane and epoxy systems",
      "Dye, textile auxiliary and ion-exchange material manufacture",
    ],
    sources: [
      ref("PubChem: identity and formula", "https://pubchem.ncbi.nlm.nih.gov/compound/1390"),
      ref(
        "Sigma-Aldrich: product information and general uses",
        "https://www.sigmaaldrich.com/US/en/product/sigma/m8878",
      ),
    ],
    confirmation: "BKML grade, assay, packaging and intended-use suitability are unconfirmed.",
  },
  "2 Methyl Imidazole": {
    synonyms: ["2-Methyl-1H-imidazole", "2-Methylglyoxaline", "2-MI"],
    formula: "C4H6N2",
    molecularWeight: "82.10 g/mol",
    description:
      "2-Methylimidazole is an N-unsubstituted imidazole bearing a methyl substituent at the 2-position. The ring nitrogens give it basic and coordinating behaviour that is relevant to synthesis and materials chemistry. Reference catalogues describe the material as a solid at 20  degrees C, although the appearance and physical limits of any commercial lot must be taken from its own certificate or specification. Documented uses include epoxy-resin acceleration and curing, manufacture of pharmaceutical and agricultural-chemical intermediates, dye and pigment chemistry, photographic chemicals, rubber and selected polymer systems. These uses describe the substance in published sources; they are not a statement that BKML's material meets any particular application or regulatory grade. Confirm grade, assay, moisture, handling and process compatibility with BKML before use.",
    specifications: [
      ["Chemical name", "2-Methyl-1H-imidazole"],
      ["CAS number", "693-98-1"],
      ["Molecular formula", "C4H6N2"],
      ["Molecular weight", "82.10 g/mol"],
      ["Physical state", "Solid at 20  degrees C (reference catalogue)"],
      ["Assay / purity", agreedGrade],
      ["Grade", agreedGrade],
    ],
    applications: [
      "Epoxy-resin curing and acceleration in selected formulations",
      "Pharmaceutical and agricultural-chemical intermediate synthesis",
      "Dye and pigment manufacture",
      "Photographic and photothermographic chemical manufacture",
      "Selected rubber, adhesive and polymer formulations",
    ],
    sources: [
      ref("PubChem: identity and reported uses", "https://pubchem.ncbi.nlm.nih.gov/compound/12749"),
      ref("TCI: identity and reference properties", "https://www.tcichemicals.com/US/en/p/M0345"),
      ref(
        "BASF: epoxy-system use",
        "https://products.basf.com/global/en/ci/2-methylimidazole-flakes",
      ),
    ],
    confirmation: "BKML grade, assay, packaging and intended-use suitability are unconfirmed.",
  },
  "4 Methyl Imidazole": {
    synonyms: ["4(5)-Methylimidazole", "5-Methyl-1H-imidazole", "4-MEI"],
    formula: "C4H6N2",
    molecularWeight: "82.10 g/mol",
    description:
      "4-Methylimidazole is a methyl-substituted imidazole; chemical databases also index it under the equivalent 5-methyl ring numbering convention. It is a small nitrogen heterocycle with a basic ring and is listed as a solid in reference supplier information. Reported industrial and laboratory roles include chemical-intermediate manufacture, selected epoxy-resin curing or acceleration systems, photographic chemicals, dyes, pigments, agricultural chemicals and rubber-related chemistry. Applications depend on the specific formulation, quality and applicable safety controls. The presence of a listed use does not imply suitability for food, pharmaceutical or other regulated use, nor does it establish BKML's grade or compliance. The customer should request a current product specification and SDS and confirm intended use, assay and handling requirements before procurement.",
    specifications: [
      ["Chemical name", "4-Methyl-1H-imidazole (also indexed as 5-methyl-1H-imidazole)"],
      ["CAS number", "822-36-6"],
      ["Molecular formula", "C4H6N2"],
      ["Molecular weight", "82.10 g/mol"],
      ["Physical state", "Solid at 20  degrees C (reference catalogue)"],
      ["Assay / purity", agreedGrade],
      ["Grade", agreedGrade],
    ],
    applications: [
      "Chemical-intermediate synthesis",
      "Selected epoxy-resin curing or accelerator formulations",
      "Photographic and photothermographic chemical manufacture",
      "Dye and pigment chemistry",
      "Agricultural-chemical and rubber-related intermediate manufacture",
    ],
    sources: [
      ref("PubChem: identity and reported uses", "https://pubchem.ncbi.nlm.nih.gov/compound/13195"),
      ref("TCI: reference properties", "https://www.tcichemicals.com/US/en/p/M0636"),
    ],
    confirmation: "BKML grade, assay, packaging and intended-use suitability are unconfirmed.",
  },
  "2 Ethyl 4 Methyl Imidazole": {
    synonyms: ["2-Ethyl-4-methyl-1H-imidazole", "2-Ethyl-5-methyl-1H-imidazole", "EMI-24", "2E4MZ"],
    formula: "C6H10N2",
    molecularWeight: "110.16 g/mol",
    description:
      "2-Ethyl-4-methylimidazole is a substituted imidazole with ethyl and methyl groups on the ring. It is used as a reactive curing agent or accelerator in selected epoxy systems, where the imidazole functionality participates in cure chemistry. Manufacturer literature also identifies roles in electronic laminates, coatings, adhesives, casting and encapsulation formulations; actual performance depends on resin, dosage, cure schedule and the supplied material. PubChem confirms the molecular identity and formula, while supplier materials describe use-specific behaviour and their own grades. Those supplier specifications must not be treated as BKML specifications. Confirm the offered physical form, assay, water content, storage conditions and compatibility with the intended resin system before use, and consult the product SDS for safe handling.",
    specifications: [
      ["Chemical name", "2-Ethyl-4-methyl-1H-imidazole"],
      ["CAS number", "931-36-2"],
      ["Molecular formula", "C6H10N2"],
      ["Molecular weight", "110.16 g/mol"],
      ["Physical appearance", "Supplier references vary by grade; confirm against lot documents"],
      ["Assay / purity", agreedGrade],
      ["Grade", agreedGrade],
    ],
    applications: [
      "Curing agent or accelerator in selected epoxy resin systems",
      "Epoxy coatings and adhesive formulations",
      "Casting and encapsulation compounds for electronic components",
      "Printed-circuit-board laminate systems",
      "Organic-chemical intermediate synthesis",
    ],
    sources: [
      ref("PubChem: identity and formula", "https://pubchem.ncbi.nlm.nih.gov/compound/70262"),
      ref("BASF: product use", "https://products.basf.com/global/en/ci/2-ethyl-4-methylimidazole"),
      ref(
        "Evonik: EMI-24 technical information",
        "https://products.evonik.com/assets/s_/us/Imicure_EMI_24_us_TDS_EN_EN_TDS_PV_52042017_en_US_US.pdf",
      ),
    ],
    confirmation: "BKML grade, assay, packaging and intended-use suitability are unconfirmed.",
  },
  "2,3 Xylidine": {
    synonyms: ["2,3-Dimethylaniline", "2,3-Dimethylbenzenamine", "3-Amino-o-xylene"],
    formula: "C8H11N",
    molecularWeight: "121.18 g/mol",
    description:
      "2,3-Xylidine is the positional isomer 2,3-dimethylaniline: an aromatic primary amine with two adjacent methyl substituents on the benzene ring. The positional identity matters because xylidine isomers are not interchangeable in synthesis. PubChem and its cited chemical references identify 2,3-dimethylaniline as a chemical intermediate, including use in dye chemistry and in the synthesis of mefenamic acid. Other downstream uses must be verified for the specific process rather than inferred from another xylidine isomer. No BKML assay, colour, water content, grade or handling specification has been supplied, so this page reports only identity-level facts. Request the lot-specific specification and SDS, and confirm that the 2,3-isomer is the required starting material.",
    specifications: [
      ["Chemical name", "2,3-Dimethylaniline"],
      ["CAS number", "87-59-2"],
      ["Molecular formula", "C8H11N"],
      ["Molecular weight", "121.18 g/mol"],
      ["Assay / purity", agreedGrade],
      ["Grade", agreedGrade],
    ],
    applications: [
      "Intermediate for mefenamic-acid synthesis",
      "Dye-intermediate manufacture",
      "Specialty aromatic-amine synthesis",
      "Research and development involving substituted anilines",
    ],
    sources: [
      ref("PubChem: identity and reported uses", "https://pubchem.ncbi.nlm.nih.gov/compound/6893"),
    ],
    confirmation:
      "Confirm the required xylidine positional isomer and BKML commercial specification.",
  },
  "2,6 Xylidine": {
    synonyms: ["2,6-Dimethylaniline", "2-Amino-1,3-dimethylbenzene", "2,6-Dimethylbenzenamine"],
    formula: "C8H11N",
    molecularWeight: "121.18 g/mol",
    description:
      "2,6-Xylidine, also called 2,6-dimethylaniline, is an aromatic primary amine with methyl groups at positions 2 and 6 relative to the amino group. It is a distinct positional isomer and should be specified by both name and CAS number in purchase documents. Published references identify it as an intermediate in the manufacture of pharmaceuticals, dyes, pesticides, antioxidants and other chemicals; the compound is also associated with the synthesis and metabolism of certain local-anaesthetic compounds. These are general downstream roles, not a claim of pharmaceutical suitability for BKML-supplied material. Confirm isomer identity, assay, impurity profile and use restrictions from the lot-specific documents before use. Follow the current SDS and process risk controls for aromatic amines.",
    specifications: [
      ["Chemical name", "2,6-Dimethylaniline"],
      ["CAS number", "87-62-7"],
      ["Molecular formula", "C8H11N"],
      ["Molecular weight", "121.18 g/mol"],
      ["Assay / purity", agreedGrade],
      ["Grade", agreedGrade],
    ],
    applications: [
      "Intermediate for pharmaceutical chemical synthesis",
      "Dye and pigment intermediate manufacture",
      "Pesticide and agrochemical intermediate manufacture",
      "Antioxidant and specialty-chemical synthesis",
      "Research on substituted aromatic amines",
    ],
    sources: [
      ref("PubChem: identity and formula", "https://pubchem.ncbi.nlm.nih.gov/compound/6896"),
      ref(
        "IARC: reported industrial uses",
        "https://inchem.org/documents/iarc/vol57/17-26dim.html",
      ),
    ],
    confirmation:
      "Confirm the required xylidine positional isomer and BKML commercial specification.",
  },
  Xylene: {
    synonyms: ["Mixed xylenes", "Dimethylbenzene isomer mixture", "Xylol"],
    formula: "C8H10 (each xylene isomer)",
    molecularWeight: "106.16 g/mol (each xylene isomer)",
    description:
      "Xylene is a common name for the ortho-, meta- and para-dimethylbenzene isomers. The catalogue listing uses CAS 1330-20-7 for mixed xylenes, not a single positional isomer. A commercial mixture may also contain ethylbenzene and other components; no blend ratio or impurity profile has been provided for BKML's listing. Mixed xylene is generally described as a colourless aromatic liquid and is used as a solvent in coatings, adhesives, printing and related industrial operations, as well as a feedstock for further chemical manufacture. Exact boiling range, density, flash point and suitability depend on isomer composition and grade, so no single-isomer property should be applied to this mixture. Request the current composition and SDS before process or regulatory decisions.",
    specifications: [
      ["Chemical identity", "Xylene isomer mixture; not one defined isomer"],
      ["CAS number", "1330-20-7 (mixed xylenes)"],
      ["Molecular formula", "C8H10 for each isomer"],
      ["Molecular weight", "106.16 g/mol for each isomer"],
      ["Physical appearance", "Typically colourless liquid; confirm supplied blend"],
      ["Isomer composition", agreedGrade],
      ["Assay / grade", agreedGrade],
    ],
    applications: [
      "Solvent in paints and coatings",
      "Solvent in adhesives and printing operations",
      "Industrial cleaning and formulation solvent, subject to grade confirmation",
      "Feedstock for further aromatic chemical manufacture",
    ],
    sources: [
      ref(
        "PubChem: mixed xylene identity and reported uses",
        "https://pubchem.ncbi.nlm.nih.gov/compound/1330-20-7",
      ),
      ref("OSHA: xylene isomer mixture entry", "https://www.osha.gov/chemicaldata"),
    ],
    confirmation:
      "Exact isomer ratio, ethylbenzene content, grade and BKML specification require confirmation.",
  },
  Toluene: {
    synonyms: ["Methylbenzene", "Toluol", "Phenylmethane"],
    formula: "C7H8",
    molecularWeight: "92.14 g/mol",
    description:
      "Toluene, also known as methylbenzene, is a single-ring aromatic hydrocarbon with one methyl substituent. Reference sources describe it as a clear, colourless, volatile liquid and document its use as an industrial solvent and chemical intermediate. Applications reported in public chemical references include paints and coatings, adhesives, inks, rubber-related formulations, cleaning products and manufacture of other chemicals. The specific suitability of a commercial grade depends on its impurity limits and customer process requirements. No BKML purity, benzene limit, grade or product-specific SDS has been provided, so these details are intentionally not stated as supply specifications. Request current documents from BKML before use, particularly where process safety, emissions, product quality or regulated end-use requirements apply.",
    specifications: [
      ["Chemical name", "Methylbenzene"],
      ["CAS number", "108-88-3"],
      ["Molecular formula", "C7H8"],
      ["Molecular weight", "92.14 g/mol"],
      ["Physical appearance", "Clear, colourless liquid (reference substance)"],
      ["Assay / purity", agreedGrade],
      ["Grade", agreedGrade],
    ],
    applications: [
      "Solvent in paints, coatings and lacquers",
      "Solvent in adhesives, inks and rubber-related formulations",
      "Industrial cleaning and formulation solvent",
      "Chemical intermediate and aromatic feedstock",
      "Solvent in selected leather and printing processes",
    ],
    sources: [
      ref("PubChem: identity and reported uses", "https://pubchem.ncbi.nlm.nih.gov/compound/1140"),
    ],
    confirmation:
      "BKML grade, benzene limit, assay, packaging and intended-use suitability are unconfirmed.",
  },
  "1,3,5 Trioxane": {
    synonyms: ["1,3,5-Trioxane", "s-Trioxane", "Trioxymethylene"],
    formula: "C3H6O3",
    molecularWeight: "90.08 g/mol",
    description:
      "1,3,5-Trioxane is the cyclic trimer of formaldehyde, consisting of a six-membered ring with alternating carbon and oxygen atoms. Reference sources identify it as a crystalline solid; PubChem reports a melting point near 62  degrees C and a boiling point near 115  degrees C at approximately atmospheric pressure. These reference values are not a BKML product specification and may be affected by purity and test method. Trioxane is used as a formaldehyde-releasing feedstock or intermediate in chemical manufacture, including processes that produce formaldehyde-based materials. Its practical role depends on process design and local handling controls. Confirm assay, moisture, appearance, grade and storage requirements against the offered lot documents before use. Do not infer grade or product suitability from general substance data.",
    specifications: [
      ["Chemical name", "1,3,5-Trioxane"],
      ["CAS number", "110-88-3"],
      ["Molecular formula", "C3H6O3"],
      ["Molecular weight", "90.08 g/mol"],
      ["Physical state", "Crystalline solid (reference substance)"],
      ["Melting point", "About 62  degrees C (reference; pressure/method dependent)"],
      ["Assay / grade", agreedGrade],
    ],
    applications: [
      "Formaldehyde feedstock and chemical intermediate",
      "Manufacture of formaldehyde-based materials and resins",
      "Chemical synthesis and process research",
      "Industrial chemical processing where trioxane is a specified feedstock",
    ],
    sources: [
      ref(
        "PubChem: identity and physical reference data",
        "https://pubchem.ncbi.nlm.nih.gov/compound/8081",
      ),
    ],
    confirmation:
      "BKML assay, moisture, grade, packaging and lot-specific physical data are unconfirmed.",
  },
  "Tetra Hydro Phthalic Anhydride (THPA)": {
    synonyms: ["Tetrahydrophthalic acid anhydride", "1,2,3,6-Tetrahydrophthalic anhydride", "THPA"],
    formula: "C8H8O3",
    molecularWeight: "152.15 g/mol",
    description:
      "Tetrahydrophthalic anhydride (THPA) is a cyclic dicarboxylic anhydride with a partially hydrogenated aromatic-ring framework. CAS 85-43-8 is associated with THPA records, but public references also list related CAS entries and mixed-isomer commercial materials. The exact isomer profile and grade therefore need to be checked against the supplier's product documents rather than inferred from a representative molecular drawing. THPA is used in resin chemistry, including polyester and alkyd resin manufacture, and as a curing component in selected thermosetting systems. Application performance depends on formulation, isomer composition and cure conditions. This page gives identity-level information only; it does not assert BKML purity, physical form, grade, packaging or compatibility. Request the product TDS and SDS for the offered material.",
    specifications: [
      ["Chemical name", "Tetrahydrophthalic anhydride"],
      ["CAS number", "85-43-8 (confirm commercial isomer/grade)"],
      ["Molecular formula", "C8H8O3"],
      ["Molecular weight", "152.15 g/mol"],
      ["Commercial isomer profile", agreedGrade],
      ["Assay / purity", agreedGrade],
      ["Grade", agreedGrade],
    ],
    applications: [
      "Curing component in selected epoxy-resin systems",
      "Polyester-resin manufacture",
      "Alkyd-resin and plasticizer-related chemical manufacture",
      "Thermoset resin and adhesive formulation",
      "Specialty chemical synthesis",
    ],
    sources: [
      ref(
        "PubChem: identity, formula and isomer records",
        "https://pubchem.ncbi.nlm.nih.gov/compound/6810",
      ),
      ref(
        "Tomo-E: THPA listing and commercial form reference",
        "https://www.tomo-e.co.jp/chemical/products/detail.php'id=29CTT23&keyword3=%E6%A8%B9%E8%84%82&page=1",
      ),
    ],
    confirmation:
      "Confirm the commercial isomer profile, grade and CAS mapping against the supplied product documents.",
  },
  "Methyltetra Hydro Phthalic Anhydride (MTHPA)": {
    synonyms: [
      "Methyltetrahydrophthalic anhydride",
      "Tetrahydromethylphthalic anhydride",
      "MTHPA",
      "MeTHPA",
    ],
    formula: "C9H10O3",
    molecularWeight: "166.17 g/mol (representative molecular identity)",
    description:
      "Methyltetrahydrophthalic anhydride (MTHPA), also called tetrahydromethylphthalic anhydride, is a methyl-substituted cyclic anhydride identified in public records under CAS 11070-44-3. This molecular formula and molecular weight describe the indexed chemical identity; commercial MTHPA products can have isomer distributions and grade-specific properties. Supplier technical literature reports use as a liquid anhydride curing agent for epoxy systems, including electrical encapsulation, castings, composites, coatings and adhesive potting. Those application details and typical numerical specifications belong to the cited supplier's grade and must not be transferred to BKML's offering. No BKML purity, viscosity, density, acid value, cure schedule or packing has been confirmed. Request the exact isomer/grade documents and evaluate the formulation with the resin supplier.",
    specifications: [
      ["Chemical name", "Methyltetrahydrophthalic anhydride"],
      ["CAS number", "11070-44-3 (confirm commercial grade/isomer profile)"],
      ["Molecular formula", "C9H10O3"],
      ["Molecular weight", "166.17 g/mol (representative molecular identity)"],
      ["Commercial isomer profile", agreedGrade],
      ["Assay / purity", agreedGrade],
      ["Grade", agreedGrade],
    ],
    applications: [
      "Anhydride curing agent for selected epoxy systems",
      "Electrical casting, potting and encapsulation formulations",
      "Composite and filament-winding resin systems",
      "Selected epoxy coatings and adhesives",
      "Pultrusion and vacuum-impregnation formulations",
    ],
    sources: [
      ref("PubChem: identity and CAS records", "https://pubchem.ncbi.nlm.nih.gov/compound/3033842"),
      ref(
        "TRIGON Chemie: MTHPA grade-specific TDS and applications",
        "https://www.trigon-chemie.com/en/produkte/mthpa-2/",
      ),
    ],
    confirmation:
      "Confirm BKML's commercial isomer distribution, grade, assay, physical properties and packaging.",
  },
  "Hexahydro Phthalic Anhydride (HHPA)": {
    synonyms: [
      "Hexahydrophthalic acid anhydride",
      "Cyclohexane-1,2-dicarboxylic anhydride",
      "HHPA",
    ],
    formula: "C8H10O3",
    molecularWeight: "154.16 g/mol",
    description:
      "Hexahydrophthalic anhydride (HHPA) is a saturated cyclic anhydride derived from hexahydrophthalic acid. Public chemical references list CAS 85-42-7 and identify cis/trans or other stereochemical records, so an image of one molecular arrangement does not establish the isomer composition of a commercial lot. HHPA is used as an anhydride curing agent in selected epoxy formulations and as a modifier in unsaturated polyester and alkyd resin chemistry. Published supplier materials also describe use in adhesives, plasticizers and electrical-insulation systems, depending on grade and formulation. These are general industry uses, not confirmed BKML applications or specifications. Confirm the commercial isomer profile, physical form, purity, moisture and product documents before selecting the material. Follow the current SDS for handling and storage.",
    specifications: [
      ["Chemical name", "Hexahydrophthalic anhydride"],
      ["CAS number", "85-42-7 (confirm commercial isomer/grade)"],
      ["Molecular formula", "C8H10O3"],
      ["Molecular weight", "154.16 g/mol"],
      ["Commercial isomer profile", agreedGrade],
      ["Assay / purity", agreedGrade],
      ["Grade", agreedGrade],
    ],
    applications: [
      "Curing agent in selected epoxy-resin systems",
      "Modifier for unsaturated polyester and alkyd resins",
      "Adhesive and thermoset-resin formulations",
      "Plasticizer-related chemical applications",
      "Electrical-insulation resin formulations, subject to grade confirmation",
    ],
    sources: [
      ref("PubChem: identity and formula", "https://pubchem.ncbi.nlm.nih.gov/compound/85689"),
      ref(
        "Nan Ya: HHPA applications",
        "https://www.npc.com.tw/j2npc/enus/prod/Chemicals/Curing-Agent%28Hardner%29/HHPA",
      ),
      ref(
        "Arkema: HHPA TDS with cis/trans description",
        "https://ark-chem.co.jp/download/293/TDS-HHPA.pdf",
      ),
    ],
    confirmation: "Confirm the commercial isomer profile, grade and supplied physical form.",
  },
  "Lactic Acid": {
    synonyms: ["2-Hydroxypropanoic acid", "2-Hydroxypropionic acid", "Milk acid"],
    formula: "C3H6O3",
    molecularWeight: "90.08 g/mol",
    description:
      "Lactic acid is a hydroxycarboxylic acid with the systematic name 2-hydroxypropanoic acid. The molecular formula and molecular weight apply to the lactic-acid molecule, but the material offered commercially may differ in optical form, concentration, water content and associated lactate species. The BKML listing does not identify L-, D- or DL-lactic acid and does not state a concentration or purity, so none is assumed here. Public references describe lactic acid in food acidulation and flavour functions, fermentation-related processes, textile dyeing and chemical synthesis; these uses are grade- and jurisdiction-dependent. This general information is not a claim of food, pharmaceutical or other regulated suitability for BKML material. Request a current specification, SDS and confirmation of stereochemistry and concentration before use.",
    specifications: [
      ["Chemical name", "2-Hydroxypropanoic acid"],
      ["CAS number", "50-21-5 (stereochemical/commercial form to confirm)"],
      ["Molecular formula", "C3H6O3"],
      ["Molecular weight", "90.08 g/mol"],
      ["Optical form", agreedGrade],
      ["Concentration / assay", agreedGrade],
      ["Grade", agreedGrade],
    ],
    applications: [
      "Acidulant and acidity regulator in suitable food-grade formulations",
      "Fermentation and lactate-process chemistry",
      "Textile dyeing and printing processes",
      "Chemical synthesis and pH adjustment where the grade is suitable",
      "Selected cosmetic or pharmaceutical formulations only when the required grade is confirmed",
    ],
    sources: [
      ref("PubChem: identity and reported uses", "https://pubchem.ncbi.nlm.nih.gov/compound/612"),
    ],
    confirmation:
      "Confirm L-, D- or DL-form, concentration, purity, grade and intended-use suitability.",
  },
  "PEG 200": {
    synonyms: ["Polyethylene glycol 200", "Macrogol 200", "PEG-200"],
    formula: "HO-(CH2CH2O)n-H; polymer distribution, not one fixed molecule",
    molecularWeight: "Nominal average molecular weight: about 200 g/mol",
    description:
      "PEG 200 is a low-molecular-weight grade of polyethylene glycol, a distribution of oligomers rather than a single compound with one fixed molecular formula. Its idealised end-group expression is HO-(CH2CH2O)n-H, while the chain-length distribution varies by material. 200 denotes a nominal average molecular weight; a supplier may define the accepted range through the grade specification. PEG 200 is generally a liquid at room temperature and is hydrophilic. Manufacturer literature describes roles as a carrier or solvent, formulation component, intermediate, lubricant and ingredient in selected adhesive, ink, agricultural and personal-care products. Those uses are grade- and regulation-specific and do not certify BKML material for a particular application. Confirm average-molecular-weight range, water, colour, grade and documentation before use.",
    specifications: [
      ["Chemical name", "Polyethylene glycol 200"],
      ["CAS number", "25322-68-3 (PEG family)"],
      ["Polymer expression", "HO-(CH2CH2O)n-H; distribution"],
      ["Molecular weight", "Nominal average about 200 g/mol; confirm range"],
      ["Physical state", "Typically liquid below average MW 600 (reference class)"],
      ["Assay / grade", agreedGrade],
    ],
    applications: [
      "Carrier solvent and formulation excipient where the required grade is confirmed",
      "Chemical synthesis and intermediate use",
      "Selected adhesive, ink and coating formulations",
      "Lubricant and processing-aid formulations",
      "Agricultural formulation uses subject to regulatory and grade confirmation",
    ],
    sources: [
      ref(
        "JECFA: PEG definition, polymer formula and functional uses",
        "https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-316.pdf",
      ),
      ref(
        "Merck: PEG 200 identity and reference range",
        "https://www.merckmillipore.com/INTL/en/product/Polyethylene-glycol-200%2CMDA_CHEM-807483",
      ),
      ref(
        "PETRONAS: PEG 200 product data and applications (grade-specific)",
        "https://www.petronas.com/pcg/sites/default/files/uploads/content/pdf/Products_Documents_PEG%20200_May23%20SCA.pdf",
      ),
    ],
    confirmation:
      "Confirm average-MW range, water/colour limits, grade, assay and application suitability.",
  },
  "PEG 400": {
    synonyms: ["Polyethylene glycol 400", "Macrogol 400", "PEG-400", "PEO-400"],
    formula: "HO-(CH2CH2O)n-H; polymer distribution, not one fixed molecule",
    molecularWeight: "Nominal average molecular weight: about 400 g/mol",
    description:
      "PEG 400 is a low-molecular-weight polyethylene glycol grade. It is a mixture of polymer chains with a distribution of chain lengths, so it should not be represented by a single fixed molecular formula. The general end-group expression is HO-(CH2CH2O)n-H; the grade name refers to a nominal average molecular weight near 400 g/mol. Public sources describe PEG 400 as a hydrophilic liquid and report use as a solvent vehicle, solubiliser, formulation excipient, humectant or plasticiser in various applications. Pharmaceutical, ophthalmic, food-contact and personal-care uses require the corresponding regulated grade and documentation; they must not be inferred for BKML material. Confirm the molecular-weight range, quality parameters, grade and intended use with BKML before ordering, and use lot-specific TDS/SDS information.",
    specifications: [
      ["Chemical name", "Polyethylene glycol 400"],
      ["CAS number", "25322-68-3 (PEG family)"],
      ["Polymer expression", "HO-(CH2CH2O)n-H; distribution"],
      ["Molecular weight", "Nominal average about 400 g/mol; confirm range"],
      ["Physical state", "Typically liquid below average MW 600 (reference class)"],
      ["Assay / grade", agreedGrade],
    ],
    applications: [
      "Solvent vehicle or solubiliser in suitable formulations",
      "Selected pharmaceutical formulations only when the required grade is confirmed",
      "Cosmetic and personal-care formulation ingredient",
      "Humectant, emulsion or suspension formulation component",
      "Plasticiser or chemical intermediate in selected industrial formulations",
    ],
    sources: [
      ref(
        "PubChem: PEG 400 identity and nominal-average meaning",
        "https://pubchem.ncbi.nlm.nih.gov/compound/Polyethylene-Glycol-400",
      ),
      ref(
        "JECFA: PEG definition and functional uses",
        "https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-316.pdf",
      ),
      ref(
        "Finar: PEG 400 applications (supplier-specific grade data)",
        "https://www.cphi-online.com/datasheet/polyethylene-glycol-400/Polyethylene%20glycol%20400.pdf",
      ),
    ],
    confirmation:
      "Confirm average-MW range, water/colour limits, grade, assay and application suitability.",
  },
  "Spent Sulphuric Acid": {
    synonyms: ["Spent sulfuric acid", "Waste sulfuric-acid stream (composition variable)"],
    formula: "No fixed formula for the spent material; H2SO4 is a component identity only",
    molecularWeight: "Not applicable to a variable-composition spent stream",
    description:
      "Spent sulphuric acid is a process-derived material whose acid strength, water content and contaminants depend on its source and treatment history. It is therefore not equivalent to pure sulphuric acid and has no single representative molecular formula, molecular weight, density or grade as a supplied stream. CAS 7664-93-9 identifies sulfuric acid as a substance, not the full composition of every spent-acid material. Public waste-treatment references describe controlled reconcentration, purification or regeneration routes for selected spent-acid streams, but applicability depends on analysis, contamination and process design. This page does not claim that BKML accepts, regenerates or supplies a particular waste stream. Composition, ownership/regulatory status, safety classification, transport and permitted route must be confirmed before any transaction. Request a current analysis and SDS for the exact material.",
    specifications: [
      ["Material identity", "Spent acid; variable composition"],
      [
        "Listed CAS",
        "7664-93-9 identifies sulfuric acid component only; full-stream identity unconfirmed",
      ],
      ["Fixed molecular formula / weight", "Not applicable to variable-composition material"],
      ["Acid strength and contaminants", agreedGrade],
      ["Physical appearance / density", agreedGrade],
      ["Grade / permitted route", agreedGrade],
    ],
    applications: [
      "Potential reconcentration or regeneration feed, only after composition and process review",
      "Potential recovery for reuse in a defined industrial process after suitable treatment",
      "No other end use is listed until source, contaminants and regulatory status are confirmed",
    ],
    sources: [
      ref(
        "PubChem: sulfuric-acid component identity",
        "https://pubchem.ncbi.nlm.nih.gov/compound/1118",
      ),
      ref(
        "European Commission JRC: spent-acid regeneration overview",
        "https://mpo.gov.cz/assets/cz/prumysl/ippc-integrovana-prevence-a-omezovani-znecisteni/referencni-dokumenty-bref/2018/10/JRC113018_WTbref_1.pdf",
      ),
      ref(
        "GMM Pfaudler: spent-acid recovery process context",
        "https://www.gmmpfaudler.com/systems-processes/process-systems-packages/acid-recovery/acid-recovery-processes/spent-acids",
      ),
    ],
    confirmation:
      "Client must confirm source, composition, contaminants, analysis, legal status and permitted handling route.",
  },
  "Distilled Solvent": {
    synonyms: ["None confirmed; generic catalogue label"],
    formula: "Not available until solvent identity and composition are confirmed",
    molecularWeight: "Not available until solvent identity and composition are confirmed",
    description:
      "Distilled Solvent is currently a generic catalogue label, not a chemically defined substance. Distillation is a separation operation; it does not identify the starting solvent or guarantee a particular final composition, purity or boiling range. Without the solvent name, feed composition, distillation cut and analytical specification, a CAS number, molecular formula, molecular weight, physical properties and safe-use applications cannot be assigned reliably. Industrial references explain that solvent recovery and distillation are tailored to the mixture and process, and recovered fractions may differ in composition. This listing therefore makes no claim that the product is ethanol, toluene, xylene or any other solvent. Before publication as a defined chemical or before procurement, obtain the client's exact identity, composition, test results, grade and SDS; until then, ask BKML for clarification.",
    specifications: [
      ["Product identity", "Generic term; not chemically defined"],
      ["CAS number", "Not assigned"],
      ["Molecular formula / weight", "Not available until identity is confirmed"],
      ["Composition, boiling range and purity", agreedGrade],
      ["Grade and SDS", agreedGrade],
    ],
    applications: [
      "No application is listed until the solvent identity and composition are confirmed.",
    ],
    sources: [
      ref(
        "IST: solvent distillation and recovered-product variability",
        "https://ist.it/en/further-information/frequently-asked-questions-about-solvent-recovery/",
      ),
      ref(
        "EU JRC: waste-solvent recovery and characterization",
        "https://mpo.gov.cz/assets/cz/prumysl/ippc-integrovana-prevence-a-omezovani-znecisteni/referencni-dokumenty-bref/2018/10/JRC113018_WTbref_1.pdf",
      ),
    ],
    confirmation:
      "Client must identify the solvent, composition, distillation cut, specifications and SDS.",
  },
};

export { agreedPacking };
