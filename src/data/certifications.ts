import type { Certification } from '@/types/content';

/**
 * AWS certification guidance for a Cloud Data Engineer path.
 * Exam facts reflect the public AWS certification pages and exam guides;
 * always re-check the official page before booking.
 */
export const certifications: Certification[] = [
  {
    id: 'cert-clf',
    order: 1,
    name: 'AWS Certified Cloud Practitioner',
    shortName: 'Cloud Practitioner',
    code: 'CLF-C02',
    level: 'Foundational',
    duration: '90 minutes',
    questions: '65 questions (multiple choice / multiple response)',
    costUsd: '100 USD',
    validity: '3 years',
    prerequisites: 'None. AWS recommends general cloud familiarity but no hands-on experience is required.',
    proves:
      'That you understand AWS cloud concepts, core services, security, billing and the shared responsibility model at a foundational level.',
    difficulty: 'Easy–Medium',
    examTopics: [
      { name: 'Cloud concepts', weight: '24%' },
      { name: 'Security and compliance', weight: '30%' },
      { name: 'Cloud technology and services', weight: '34%' },
      { name: 'Billing, pricing and support', weight: '12%' },
    ],
    prepResourceIds: ['aws-skill-builder', 'aws-docs', 'aws-free-tier', 'aws-pricing-calculator'],
    officialUrl: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
    examGuideUrl:
      'https://d1.awsstatic.com/training-and-certification/docs-cloud-practitioner/AWS-Certified-Cloud-Practitioner_Exam-Guide.pdf',
    importanceForCDE: 'Low',
    importanceNote:
      'Useful if you are completely new to AWS and want a structured vocabulary. As an experienced developer, you can usually skip it and go straight to hands-on fundamentals plus the Data Engineer Associate later.',
    recommendedTiming: 'Optional. Only if AWS is entirely new and you want an early confidence win.',
    orderNote: 'Take first only if you need a gentle entry point. It does not prove data engineering ability.',
  },
  {
    id: 'cert-saa',
    order: 2,
    name: 'AWS Certified Solutions Architect – Associate',
    shortName: 'Solutions Architect',
    code: 'SAA-C03',
    level: 'Associate',
    duration: '130 minutes',
    questions: '65 questions (multiple choice / multiple response)',
    costUsd: '150 USD',
    validity: '3 years',
    prerequisites: 'No formal prerequisite. AWS recommends at least one year of hands-on AWS design experience.',
    proves:
      'That you can design secure, resilient, high-performing and cost-optimised architectures on AWS, including networking, IAM and multi-service trade-offs.',
    difficulty: 'Medium',
    examTopics: [
      { name: 'Design secure architectures', weight: '30%' },
      { name: 'Design resilient architectures', weight: '26%' },
      { name: 'Design high-performing architectures', weight: '24%' },
      { name: 'Design cost-optimized architectures', weight: '20%' },
    ],
    prepResourceIds: ['aws-skill-builder', 'aws-well-architected', 'aws-architecture-center', 'aws-workshops'],
    officialUrl: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/',
    examGuideUrl:
      'https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Exam-Guide.pdf',
    importanceForCDE: 'Medium',
    importanceNote:
      'Valuable because data platforms are architectures: VPC, IAM, S3, encryption, resilience and cost all appear. It is broader than data engineering, so do not let it delay the Data Engineer Associate forever.',
    recommendedTiming: 'After 6–9 months of AWS hands-on work, ideally after your first S3/Glue/Lambda projects.',
    orderNote: 'Optional but useful. Choose either SAA or DEA as your first associate certification, not both at once.',
  },
  {
    id: 'cert-dea',
    order: 3,
    name: 'AWS Certified Data Engineer – Associate',
    shortName: 'Data Engineer',
    code: 'DEA-C01',
    level: 'Associate',
    duration: '130 minutes',
    questions: '65 questions (multiple choice / multiple response)',
    costUsd: '150 USD',
    validity: '3 years',
    prerequisites:
      'No formal prerequisite. AWS recommends 2–3 years of data engineering experience and 1–2 years of hands-on AWS data work.',
    proves:
      'That you can ingest and transform data, manage data stores and lifecycles, operate pipelines, and apply security and governance on AWS.',
    difficulty: 'Medium–High',
    examTopics: [
      { name: 'Data ingestion and transformation', weight: '34%' },
      { name: 'Data store management', weight: '26%' },
      { name: 'Data operations and support', weight: '22%' },
      { name: 'Data security and governance', weight: '18%' },
    ],
    prepResourceIds: ['aws-cert-dea', 'aws-skill-builder', 'aws-glue', 'aws-athena', 'aws-redshift', 'aws-workshops'],
    officialUrl: 'https://aws.amazon.com/certification/certified-data-engineer-associate/',
    examGuideUrl:
      'https://d1.awsstatic.com/training-and-certification/docs-data-engineer-associate/AWS-Certified-Data-Engineer-Associate_Exam-Guide.pdf',
    importanceForCDE: 'High',
    importanceNote:
      'The most directly relevant AWS certification for this path. It validates Glue, Athena, Redshift, Kinesis, IAM, Lake Formation and pipeline operations — but only take it after you have built real pipelines, not as a substitute for them.',
    recommendedTiming: 'End of Year 1 or during Year 2, after at least 3–4 substantial AWS data projects.',
    orderNote: 'Prioritise this certification once you have practical experience. It is the target credential for Cloud Data Engineer roles.',
  },
  {
    id: 'cert-dva',
    order: 4,
    name: 'AWS Certified Developer – Associate',
    shortName: 'Developer',
    code: 'DVA-C02',
    level: 'Associate',
    duration: '130 minutes',
    questions: '65 questions (multiple choice / multiple response)',
    costUsd: '150 USD',
    validity: '3 years',
    prerequisites: 'No formal prerequisite. AWS recommends one year of hands-on development and AWS experience.',
    proves:
      'That you can develop, deploy, secure and troubleshoot applications on AWS using Lambda, API Gateway, DynamoDB, S3, IAM, CI/CD and observability.',
    difficulty: 'Medium',
    examTopics: [
      { name: 'Development with AWS services', weight: '32%' },
      { name: 'Security', weight: '26%' },
      { name: 'Deployment', weight: '24%' },
      { name: 'Troubleshooting and optimization', weight: '18%' },
    ],
    prepResourceIds: ['aws-skill-builder', 'aws-lambda', 'aws-docs', 'github-actions-docs'],
    officialUrl: 'https://aws.amazon.com/certification/certified-developer-associate/',
    examGuideUrl:
      'https://d1.awsstatic.com/training-and-certification/docs-dev-associate/AWS-Certified-Developer-Associate_Exam-Guide.pdf',
    importanceForCDE: 'Medium',
    importanceNote:
      'Helpful for Lambda-based ingestion and CI/CD, and a natural fit for your full-stack background. It is less data-specific than DEA, so treat it as optional unless your role is heavily serverless.',
    recommendedTiming: 'Optional, any time after Lambda/S3/CI-CD experience. Do not prioritise over DEA.',
    orderNote: 'Optional. Choose it if you want a developer-flavoured AWS credential or your team is serverless-first.',
  },
  {
    id: 'cert-soa',
    order: 5,
    name: 'AWS Certified CloudOps Engineer – Associate',
    shortName: 'CloudOps Engineer',
    code: 'SOA-C02',
    level: 'Associate',
    duration: '130 minutes',
    questions: '65 questions plus labs in some delivery formats',
    costUsd: '150 USD',
    validity: '3 years',
    prerequisites: 'No formal prerequisite. AWS recommends about one year of operating AWS workloads.',
    proves:
      'That you can monitor, secure, network, automate and optimise production workloads on AWS, including business continuity and cost/performance tuning.',
    difficulty: 'Medium–High',
    examTopics: [
      { name: 'Monitoring, logging and remediation', weight: '20%' },
      { name: 'Reliability and business continuity', weight: '16%' },
      { name: 'Networking and content delivery', weight: '18%' },
      { name: 'Automation', weight: '18%' },
      { name: 'Security and compliance', weight: '16%' },
      { name: 'Cost and performance optimization', weight: '12%' },
    ],
    prepResourceIds: ['aws-skill-builder', 'cloudwatch-docs', 'cloudtrail-docs', 'terraform-docs', 'aws-well-architected'],
    officialUrl: 'https://aws.amazon.com/certification/certified-cloudops-engineer-associate/',
    examGuideUrl:
      'https://d1.awsstatic.com/training-and-certification/docs-sysops-associate/AWS-Certified-SysOps-Administrator-Associate_Exam-Guide.pdf',
    importanceForCDE: 'Low',
    importanceNote:
      'Operations knowledge matters, but this exam overlaps heavily with what you learn building pipelines and with SAA. Only take it if you move toward Data Platform Engineer or CloudOps.',
    recommendedTiming: 'Optional, after production operations experience. Not part of the recommended core path.',
    orderNote: 'Skip unless your job requires it. Production experience teaches the same material more directly.',
  },
];

export const certificationMap: Record<string, Certification> = Object.fromEntries(
  certifications.map((certification) => [certification.id, certification]),
);

export const recommendedCertificationPath = [
  {
    step: 'Build first',
    label: '3–4 hands-on AWS data projects',
    detail: 'S3 lake, Lambda pipeline, Glue ETL, Athena analytics. Certifications without projects do not survive interviews.',
  },
  {
    step: 'Optional foundation',
    label: 'Cloud Practitioner (CLF-C02)',
    detail: 'Only if AWS is completely new. Otherwise spend the time on hands-on labs.',
  },
  {
    step: 'Core credential',
    label: 'Data Engineer – Associate (DEA-C01)',
    detail: 'The priority certification for this roadmap. Book it after real Glue, Athena, Redshift and Kinesis practice.',
  },
  {
    step: 'Architecture depth',
    label: 'Solutions Architect – Associate (SAA-C03)',
    detail: 'Optional second credential if your target role involves platform or architecture decisions.',
  },
];

export const certificationRealityCheck = [
  'A certification proves exam knowledge, not production judgement. Interviewers still ask about failures, cost, data quality and trade-offs.',
  'Do not collect every associate certification. Two relevant credentials plus strong projects beat five badges and no portfolio.',
  'Hands-on labs cost money. Use Free Tier carefully, set AWS Budgets, and destroy resources after each lab.',
  'Exam questions are scenario-based. Memorising service names is not enough; understand when a service is the wrong choice.',
  'Re-check exam guides and prices on the official AWS page before booking — AWS updates exams and regional pricing.',
];
