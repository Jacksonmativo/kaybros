// All copy for the Company Profile page lives here (taken from Kaybros_Profile.docx).
// Edit text in this file – no need to touch the component or CSS.

export const company = {
  name: "Kaybros Spacialmetric Ltd",
  tagline: ["Data that guides decisions.", "Media that tells the story."],
  heroText:
    "Kaybros Spacialmetric Ltd provides construction, civil engineering, geotechnical and mining services.",
  overview:
    "Established in 2017, Kaybros Spacialmetric Ltd provides construction, civil engineering, geotechnical and mining services. We also deliver research, government advisory, communications, community engagement, socio-economic impact assessment and training services for public institutions, development partners and private clients.",
  vision:
    "To be a trusted Kenyan partner for construction, ground development and consultancy, known for dependable delivery and sound technical decisions.",
  mission:
    "To deliver well-planned projects and practical advice that meet client needs and account for the people, land and water affected by our work.",
  values: [
    "Accuracy",
    "Transparency",
    "Reliability",
    "Timeliness",
    "Confidentiality",
    "Excellence",
  ],
};

// The three pillars from the cover page. serviceIds point into `services` below.
export const pillars = [
  {
    id: "construction",
    name: "Construction",
    icon: "building",
    serviceIds: ["construction"],
  },
  {
    id: "geotechnical-mining",
    name: "Geotechnical and mining",
    icon: "mountain",
    serviceIds: ["geotechnical", "mining-feasibility"],
  },
  {
    id: "consultancy",
    name: "Consultancy",
    icon: "chart",
    serviceIds: ["data", "media", "advisory", "community", "socio", "training"],
  },
];

export const services = [
  {
    id: "construction",
    label: "Construction and civil engineering",
    title: "Construction and civil engineering",
    intro: [
      "We coordinate building projects from planning and design coordination through construction, renovation and finishing.",
    ],
    blocks: [
      {
        title: "Building works and renovations",
        text: "We plan quantities, programme the works and coordinate trades for residential construction, property upgrades, roofing and interior fit-out.",
      },
      {
        title: "Civil and site works",
        text: "We support excavation, rock placement, reinforcement and gabion works. Site assessments inform levels, alignments, drainage, erosion control and rehabilitation requirements.",
      },
    ],
    deliverables: [
      {
        area: "Planning and costing",
        outputs: "Scope of works, construction programme and cost estimate",
      },
      {
        area: "Civil and site works",
        outputs: "Site layouts, setting-out schedules and measured quantities",
      },
      {
        area: "Construction and handover",
        outputs: "Progress reports, inspection records and snag list",
      },
    ],
  },
  {
    id: "geotechnical",
    label: "Geotechnical and quarry services",
    title: "Geotechnical and quarry services",
    intro: [],
    blocks: [
      {
        title: "Ground investigation",
        text: "We carry out rotary drilling and sampling to establish subsurface conditions. Geologists log the samples in the field so the project team can use the ground information in design and construction planning.",
      },
      {
        title: "Topographic surveying and setting out",
        text: "We use total station surveys to map terrain and set out project levels and alignments ahead of earthworks and construction.",
      },
      {
        title: "Quarry operations support",
        text: "We provide field support for active quarry operations, including extraction and haulage activities.",
      },
    ],
    deliverables: [
      {
        area: "Ground investigation",
        outputs: "Borehole logs, sample register and ground investigation report",
      },
      {
        area: "Survey and setting out",
        outputs:
          "Topographic plans, control-point schedule and setting-out records",
      },
      {
        area: "Quarry support",
        outputs:
          "Field observations, extraction and haulage summaries, and progress records",
      },
    ],
  },
  {
    id: "mining-feasibility",
    label: "Mining project feasibility studies",
    title: "Mining project feasibility studies",
    intro: [
      "We assess the technical and commercial case for developing or expanding a mine, quarry or mineral processing project. The scope can include review of available geology and resource information, comparison of mining and processing options, production scenarios, infrastructure and logistics, market assumptions and cost estimates.",
      "We develop cash-flow scenarios using stated assumptions for output, recovery, prices, capital costs and operating costs. We test sensitivity to changes in those inputs and record material risks, environmental and social considerations, and information gaps. The level of assessment depends on the maturity of the project and the quality of available data. Where the scope requires specialist surveys or independent technical sign-off, we identify those needs in the work plan.",
    ],
    blocks: [],
    deliverables: [
      {
        area: "Technical appraisal",
        outputs:
          "Mine or quarry options comparison, production scenarios and processing assumptions",
      },
      {
        area: "Commercial appraisal",
        outputs:
          "Capital and operating cost estimates, cash-flow model and sensitivity analysis",
      },
      {
        area: "Feasibility and risks",
        outputs: "Feasibility report, risk register and recommended next steps",
      },
    ],
  },
  {
    id: "data",
    label: "Data analysis and research",
    title: "Data analysis and research",
    intro: [
      "We use survey and administrative data to assess programme performance, service coverage and public revenue.",
    ],
    blocks: [
      {
        title: "Data collection and quality assurance",
        text: "Develop survey instruments and sampling approaches for the agreed population. Configure digital questionnaires, pilot the tools, train enumerators and supervise fieldwork. Track submissions and review missing, duplicate or inconsistent responses during collection.",
      },
      {
        title: "Analysis, dashboards and reporting",
        text: "Organise survey, administrative and programme data for analysis. Where records support it, compare findings across wards, facilities, beneficiary groups or time periods. Use maps to show service coverage and dashboards or management briefs to explain the results.",
      },
      {
        title: "Monitoring, evaluation and learning",
        text: "Develop theories of change, results frameworks and indicator definitions. Support baseline, midline and endline assessments, review progress against agreed targets and document lessons for future delivery.",
      },
      {
        title: "Revenue and financial analysis",
        text: "Analyse own-source revenue by stream, location or period where records allow. Review budget execution, identify variances and use documented assumptions to compare forecasts and scenarios for management review.",
      },
    ],
    deliverables: [
      {
        area: "Survey and data quality",
        outputs:
          "Sampling plan, digital questionnaires, cleaned datasets and data dictionary",
      },
      {
        area: "Analysis and reporting",
        outputs: "Analytical report, service coverage maps and dashboard",
      },
      {
        area: "Evaluation and finance",
        outputs:
          "Results framework, evaluation report, revenue diagnostic and forecast",
      },
    ],
  },
  {
    id: "media",
    label: "Media consultancy and communication",
    title: "Media consultancy and communication",
    intro: [
      "We help public institutions explain policies, services and programme results in a format people can understand and use.",
    ],
    blocks: [
      {
        title: "Government communication strategy",
        text: "We develop communication plans, agree key messages and define who reviews and approves public statements.",
      },
      {
        title: "Content production",
        text: "We prepare speeches, releases and policy briefs, and document projects through photography, video and infographics.",
      },
      {
        title: "Digital and social media",
        text: "We plan editorial calendars, coordinate publishing and track audience engagement across agreed channels.",
      },
      {
        title: "Public awareness campaigns",
        text: "We adapt outreach materials for radio, print, digital channels and community events, including local-language messaging where appropriate.",
      },
      {
        title: "Media training and campaign reporting",
        text: "We prepare spokespeople for interviews and assess campaigns against agreed measures such as reach and engagement.",
      },
    ],
    deliverables: [
      {
        area: "Strategy and outreach",
        outputs: "Communication plan, message guide and campaign calendar",
      },
      {
        area: "Content and media",
        outputs:
          "Press materials, briefs, photo and video assets, and infographics",
      },
      {
        area: "Training and reporting",
        outputs:
          "Spokesperson briefing pack, interview exercises and campaign performance report",
      },
    ],
  },
  {
    id: "advisory",
    label: "Government advisory",
    title: "Government advisory",
    intro: [
      "We help public institutions interpret evidence, assess options and turn agreed priorities into actions that can be assigned and tracked.",
    ],
    blocks: [
      {
        title: "Planning, service delivery and implementation",
        text: "Review programme and administrative records, consult relevant stakeholders and document gaps in coverage or implementation. Summarise the options in a decision brief and, where agreed, develop an action plan with responsibilities, review dates and progress measures.",
      },
      {
        title: "Implementation monitoring",
        text: "We agree on measures of progress, assign responsibilities and set review dates with the client. We use progress records and feedback to identify decisions or adjustments needed during implementation.",
      },
      {
        title: "Stakeholder coordination",
        text: "We document stakeholder priorities and decisions so they can be reflected in the implementation plan and reviewed at agreed milestones.",
      },
    ],
    deliverables: [
      {
        area: "Diagnostics and options",
        outputs: "Service-gap assessment and policy or programme options brief",
      },
      {
        area: "Implementation",
        outputs:
          "Prioritised action plan, responsibility matrix and milestone schedule",
      },
      {
        area: "Monitoring",
        outputs:
          "Indicator tracker, stakeholder consultation record and management brief",
      },
    ],
  },
  {
    id: "community",
    label: "Community-based consultancy",
    title: "Community-based consultancy",
    intro: [
      "We assess community needs and service gaps through household surveys, interviews, focus groups and participatory mapping. Stakeholder mapping and an agreed engagement plan help capture the views of affected residents, community organisations, local leaders and groups who may be underrepresented.",
      "We translate consultation findings into a prioritised action plan, programme design or monitoring framework. For ongoing programmes, we can document commitments, set up feedback registers and track agreed actions with client and community representatives.",
    ],
    blocks: [],
    deliverables: [
      {
        area: "Community assessment",
        outputs: "Needs assessment, household survey results and service-gap maps",
      },
      {
        area: "Stakeholder engagement",
        outputs:
          "Stakeholder register, engagement plan and consultation findings",
      },
      {
        area: "Implementation",
        outputs:
          "Prioritised community action plan, feedback register and monitoring indicators",
      },
    ],
  },
  {
    id: "socio",
    label: "Socio-economic impact assessment",
    title: "Socio-economic impact assessment",
    intro: [
      "We assess how proposed or ongoing projects affect households, workers, local businesses and public services. We support assessments for mining, quarrying, infrastructure and community development projects from planning through implementation and follow-up.",
    ],
    blocks: [
      {
        title: "Baseline studies and field consultation",
        text: "We combine household and business surveys, interviews, focus groups and administrative records to document local conditions. Baseline indicators can cover employment, household income, livelihoods, access to services and reliance on land or natural resources.",
      },
      {
        title: "Impact analysis and monitoring",
        text: "We examine potential benefits and adverse effects, including who is likely to gain, who may face losses and how effects vary across locations and groups. We translate findings into measures such as local hiring and procurement opportunities, livelihood support, stakeholder engagement and indicators for tracking changes over time.",
      },
    ],
    deliverables: [
      {
        area: "Baseline",
        outputs:
          "Household and livelihood baseline report, survey dataset and stakeholder profile",
      },
      {
        area: "Impact analysis",
        outputs:
          "Impact matrix, assessment report and proposed mitigation and benefit measures",
      },
      {
        area: "Follow-up",
        outputs:
          "Monitoring framework with indicators, responsibilities and reporting schedule",
      },
    ],
  },
  {
    id: "training",
    label: "Training and capacity building",
    title: "Training and capacity building",
    intro: [
      "We design practical training for government teams, community organisations, field staff and project teams. We agree on the skills participants need, develop exercises around their work and assess what they can apply after the training.",
    ],
    blocks: [
      {
        title: "Research, data and programme monitoring",
        text: "Training can cover digital data collection, field supervision, data quality checks, indicator design, dashboard interpretation and reporting. Participants practise with sample questionnaires, datasets and reporting templates.",
      },
      {
        title: "Community engagement and public communication",
        text: "We train teams in stakeholder mapping, consultation facilitation, feedback documentation and public messaging. Workshops can include interview practice, presentation skills and exercises in responding to community questions.",
      },
      {
        title: "Project and site teams",
        text: "We run briefings and workshops on site documentation, progress reporting, community liaison and recording environmental and social commitments on construction, quarrying and mining projects.",
      },
    ],
    deliverables: [
      {
        area: "Training design",
        outputs:
          "Training needs assessment, learning objectives and session plan",
      },
      {
        area: "Training materials",
        outputs: "Facilitator guide, participant workbook and practical exercises",
      },
      {
        area: "Assessment and follow-up",
        outputs:
          "Knowledge or skills assessment, workshop report and follow-up action plan",
      },
    ],
  },
];

export const sectorsIntro =
  "We support assignments across Kenya. Typical deliverables are agreed with each client and matched to the project stage, available data and specialist input required.";

export const sectors = [
  {
    name: "Mining",
    deliverables: [
      "Ground investigation logs and topographic plans",
      "Mine or quarry development options report",
      "Production and mineral processing scenarios",
      "Capital and operating cost estimates",
      "Cash-flow model with sensitivity analysis",
      "Feasibility report with a risk register and next steps",
    ],
  },
  {
    name: "Civil engineering",
    deliverables: [
      "Site reconnaissance and topographic survey report",
      "Setting-out drawings and levels schedule",
      "Drainage and erosion-control layouts",
      "Earthworks and civil works quantity schedules",
      "Civil works cost estimate",
      "Inspection records for earthworks and gabion works",
    ],
  },
  {
    name: "Construction",
    deliverables: [
      "Scope of works and construction programme",
      "Materials and quantities schedule",
      "Itemised construction cost plan",
      "Site progress and inspection reports",
      "Snag list and closeout tracker",
      "Handover records for completed works",
    ],
  },
  {
    name: "Health",
    deliverables: [
      "Health facility inventory and service coverage maps",
      "Service access and utilisation baseline report",
      "Health service performance dashboard",
      "Facility data quality assessment report",
      "Public health outreach materials",
      "Programme evaluation brief",
    ],
  },
  {
    name: "Education and early childhood development",
    deliverables: [
      "School and early childhood centre inventory",
      "Enrolment and attendance dashboard",
      "Bursary allocation and tracking report",
      "Learning environment needs assessment",
      "Training materials for programme staff",
    ],
  },
  {
    name: "Agriculture",
    deliverables: [
      "Farmer register and baseline profiles",
      "Agricultural extension coverage maps",
      "Field monitoring forms and indicator tracker",
      "Productivity and livelihood performance report",
      "Farmer training guides and handouts",
      "Agricultural programme evaluation report",
    ],
  },
  {
    name: "Revenue and finance",
    deliverables: [
      "Own-source revenue stream inventory",
      "Revenue collection and compliance diagnostic",
      "Budget execution and variance dashboard",
      "Revenue forecast with alternative scenarios",
      "Management brief with prioritised actions",
    ],
  },
  {
    name: "Water, environment and climate",
    deliverables: [
      "Water-point asset inventory",
      "Water service coverage and access maps",
      "Climate and service vulnerability assessment",
      "Environmental monitoring register",
      "Community awareness materials",
      "Programme progress and indicator reports",
    ],
  },
  {
    name: "Roads, housing and infrastructure",
    deliverables: [
      "Infrastructure asset and project register",
      "Project location and service area maps",
      "Physical progress dashboard",
      "Dated photographic progress records",
      "Stakeholder update briefs",
      "Infrastructure service access assessment",
    ],
  },
  {
    name: "Youth, gender and social protection",
    deliverables: [
      "Beneficiary register and demographic profiles",
      "Needs and inclusion assessment report",
      "Indicator dashboard disaggregated by age and sex",
      "Community consultation and feedback report",
      "Programme evaluation report",
      "Targeted outreach and referral materials",
    ],
  },
];

export const howWeWork = {
  intro:
    "At inception, we agree on scope, outputs, responsibilities, review dates and acceptance criteria. The lead consultant coordinates delivery and review. We agree how confidential information will be handled, track risks and changes, and obtain client sign-off before handover.",
  stages: [
    {
      title: "Briefing",
      text: "Agree on the objective, audience and intended use.",
    },
    {
      title: "Scope and proposal",
      text: "Set the methods, timeline, fees and deliverables.",
    },
    {
      title: "Information gathering",
      text: "Review records and collect primary data as agreed.",
    },
    {
      title: "Analysis and drafting",
      text: "Interpret findings and develop the agreed outputs.",
    },
    {
      title: "Validation",
      text: "Review findings and draft materials with the client.",
    },
    {
      title: "Delivery and handover",
      text: "Provide final outputs and agreed training or orientation.",
    },
    {
      title: "Follow-up",
      text: "Provide post-delivery support within the agreed scope.",
    },
  ],
  assignments: [
    "County revenue diagnostics",
    "Programme evaluations",
    "Health performance dashboards",
    "Agricultural outreach campaigns",
    "Infrastructure progress reporting",
  ],
  tender:
    "Contact us for tender enquiries and supporting documentation. The evidence package can include company registration and tax compliance documents, comparable assignment references, proposed personnel and CVs, and technical or financial information requested in the tender.",
};

export const contact = {
  intro:
    "Contact our team to discuss an assignment, request a proposal or arrange a briefing.",
  name: "Harrison Nyegenye",
  role: "Director and Lead Consultant",
  phoneDisplay: "+254 707 971 926",
  phoneHref: "tel:+254707971926",
  whatsappHref: "https://wa.me/254707971926",
  emails: ["munyaoevans@gmail.com", "info@kaybros.co.ke"],
  generalPhoneDisplay: "+254 706 676 062",
  generalPhoneHref: "tel:+254706676062",
  office: [
    "Greenhouse Mall, 3rd Floor, Suite 14",
    "Ngong Road, Adams Arcade",
    "Nairobi County, Kenya",
  ],
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Greenhouse+Mall+Ngong+Road+Adams+Arcade+Nairobi",
  briefTitle: "What to include in your brief",
  briefText:
    "Include the project objective, location, intended audience, expected outputs and delivery date. Where available, share the scope of work and relevant background material.",
  briefChecklist: [
    "Project objective",
    "Location",
    "Intended audience",
    "Expected outputs",
    "Delivery date",
    "Scope of work and background material (where available)",
  ],
};
