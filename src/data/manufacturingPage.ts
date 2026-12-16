export const manufacturingSlug = 'industries/manufacturing';

export function isManufacturingPage(slug: string) {
	return slug === manufacturingSlug;
}

export const manufacturingPage = {
	heroTitle: 'AR VR Manufacturing Solutions',
	summary:
		'Prepare your workforce for complex tasks, simplify equipment maintenance, and visualize industrial operations with custom XR applications. EuphoriaXR develops virtual reality training, augmented reality assistance, digital twin experiences, and interactive industrial tools for manufacturers.',
	heroCta: { href: '/contact/', label: 'Discuss your manufacturing project' },
	heroImage: '/manufacturing/images/hero.webp',
	why: {
		eyebrow: 'Manufacturing',
		title: 'How AR and VR are used in manufacturing',
		body: 'AR and VR in manufacturing support workforce training, equipment maintenance, assembly, quality inspection, and industrial visualization. Augmented reality overlays digital guidance on physical equipment, while virtual reality lets employees practice procedures in simulated environments. Mixed reality adds spatially anchored interaction with digital objects — so plants can rehearse changeovers in VR, then use AR to guide approved procedures on the real line.',
		image: '/manufacturing/images/intro.webp',
		imageAlt: 'Industrial VR training on the factory floor',
	},
	challenges: {
		eyebrow: 'Challenges',
		title: 'Manufacturing challenges our XR solutions address',
		lead: 'Practical XR starts with a real operating problem — the industrial workflows where controlled, repeatable digital experiences support existing teams and processes.',
		items: [
			{
				title: 'Workplace safety risks',
				body: 'Practice hazard recognition and emergency decisions before supervised work on the production floor.',
				icon: '/manufacturing/icons/industrial-safety-shield.svg',
			},
			{
				title: 'Equipment downtime',
				body: 'Rehearse changeovers and machine operation without occupying production equipment.',
				icon: '/manufacturing/icons/equipment-operations-gear.svg',
			},
			{
				title: 'Workforce skills gaps',
				body: 'Turn expert knowledge into guided practice for new hires and experienced operators.',
				icon: '/manufacturing/icons/workforce-training.svg',
			},
			{
				title: 'Inconsistent procedures',
				body: 'Deliver the same approved assembly and inspection instructions across shifts.',
				icon: '/manufacturing/icons/digital-work-instructions.svg',
			},
			{
				title: 'Training overhead',
				body: 'Reuse digital training modules across sites and reduce repeated instructor demonstrations.',
				icon: '/manufacturing/icons/vr-headset.svg',
			},
			{
				title: 'Complex industrial equipment',
				body: 'Explore internal components and operating sequences through interactive 3D models.',
				icon: '/manufacturing/icons/3d-model-digital-twin.svg',
			},
		],
	},
	solutions: {
		eyebrow: 'Solutions',
		title: 'AR & VR development solutions for manufacturing',
		lead: 'Custom industrial XR applications for workforce readiness, production workflows, and equipment performance.',
		items: [
			{
				title: 'Industrial VR Training & Onboarding',
				body: 'Give operators role-specific practice before supervised work. Immersive modules combine guided lessons, independent exercises, and competency assessments — with reuse across shifts and sites, plus tracking for errors, completion, and refresher needs.',
				image: '/manufacturing/images/sol-vr-training.webp',
			},
			{
				title: 'Workplace Safety Simulations',
				body: 'Rehearse hazard recognition, emergency response, and safe-work decisions in realistic virtual environments built around EHS-approved procedures. VR complements required practical instruction — it does not replace employer obligations.',
				image: '/manufacturing/images/sol-safety.webp',
			},
			{
				title: 'Machinery Operation Simulations',
				body: 'Let operators learn equipment controls, operating sequences, and selected fault conditions in a virtual replica — including start-up, shutdown, and changeover scenarios with coaching metrics.',
				image: '/manufacturing/images/sol-machinery.webp',
			},
			{
				title: 'AR Maintenance and Repair',
				body: 'Guide technicians with component identification, approved service steps, and contextual 3D references on tablets or compatible wearables. Support preventive maintenance with versioned instructions and offline fallback.',
				image: '/manufacturing/images/sol-ar-maintenance.webp',
			},
			{
				title: 'Industrial Digital Twins & Factory Planning',
				body: 'Explore factory layouts, equipment placement, and production flows in interactive 3D. Connected digital twins can incorporate approved machine or IoT data for monitoring — with synchronized information and validated representations.',
				image: '/manufacturing/images/sol-digital-twin.webp',
			},
			{
				title: 'Assembly Line & Changeover Training',
				body: 'Teach assembly order, tooling selection, product variants, and quality checkpoints through interactive exercises. Simulate line changeovers before workers perform them on equipment.',
				image: '/manufacturing/images/sol-assembly.webp',
			},
			{
				title: 'Quality Control and Inspection',
				body: 'Give inspectors contextual checklists, part references, and guided observation records. Highlight inspection points and connect findings to approved quality workflows when supported.',
				image: '/manufacturing/images/sol-quality.webp',
			},
			{
				title: 'Remote Expert Assistance',
				body: 'Help technicians share an asset view with specialists who can annotate components and explain procedures remotely — supporting dispersed maintenance teams and reducing avoidable travel.',
				image: '/manufacturing/images/sol-remote.webp',
			},
			{
				title: 'Virtual Factory Walkthroughs',
				body: 'Showcase production facilities, orient new employees, and support engineering reviews through interactive factory tours. Choose 360-degree capture for orientation or real-time 3D for interactive planning.',
				image: '/manufacturing/images/sol-walkthrough.webp',
			},
		],
	},
	tech: {
		eyebrow: 'Technology',
		title: 'AR vs. VR vs. MR in manufacturing',
		lead: 'Different technologies support different environments. Match the interaction to the task before choosing hardware.',
		items: [
			{
				abbr: 'AR',
				title: 'Augmented reality',
				hook: 'Guidance at the point of work',
				body: 'Guide maintenance, assembly and inspections on actual equipment using tablets or supported wearables.',
			},
			{
				abbr: 'VR',
				title: 'Virtual reality',
				hook: 'Practice away from live operations',
				body: 'Rehearse procedures, hazards and equipment faults away from live machinery using headsets or desktop alternatives.',
			},
			{
				abbr: 'MR',
				title: 'Mixed reality',
				hook: 'Spatial collaboration and visualization',
				body: 'Review spatially anchored machine models, workstation layouts and engineering concepts with compatible MR hardware.',
			},
		],
		cta: {
			heading: 'Start with a high-value industrial XR pilot.',
			body: "Bring us one equipment, training or maintenance challenge. We'll help define the workflow, platform and scope.",
			href: '/contact/',
			label: 'Book a consultation',
		},
	},
	sectors: {
		eyebrow: 'Sectors',
		title: 'Manufacturing and industrial sectors we serve',
		lead: 'Industry-specific training and operational use cases, designed around real equipment and established workflows.',
		items: [
			{
				title: 'Heavy machinery',
				body: 'Operator practice, service training and interactive machinery demonstrations.',
				icon: '/manufacturing/icons/manufacturing-factory.svg',
			},
			{
				title: 'Automotive manufacturing',
				body: 'Assembly sequence training, changeovers and component inspection.',
				icon: '/manufacturing/icons/manufacturing-factory.svg',
			},
			{
				title: 'Electronics',
				body: 'Precision assembly, component identification and work instructions.',
				icon: '/manufacturing/icons/manufacturing-factory.svg',
			},
			{
				title: 'Metal and fabrication',
				body: 'Equipment familiarization, fabrication workflows and hazard recognition.',
				icon: '/manufacturing/icons/manufacturing-factory.svg',
			},
			{
				title: 'Food and beverage',
				body: 'Packaging changeovers, hygiene procedures and facility orientation.',
				icon: '/manufacturing/icons/manufacturing-factory.svg',
			},
			{
				title: 'Consumer goods',
				body: 'Production onboarding, packaging-line training and 3D product configurators.',
				icon: '/manufacturing/icons/manufacturing-factory.svg',
			},
		],
	},
	benefits: {
		eyebrow: 'Business outcomes',
		title: 'Business benefits of AR & VR in manufacturing',
		lead: 'Measure industrial XR against your current process. Establish a baseline for one workflow and compare the same task after a pilot.',
		items: [
			{
				title: 'Training efficiency',
				body: 'Compare instructor hours, learner time, and time to demonstrated competency — then track reuse across cohorts.',
			},
			{
				title: 'Procedural consistency',
				body: 'Measure first-pass task completion, missed steps, and errors against an approved procedure.',
			},
			{
				title: 'Workplace safety readiness',
				body: 'Assess hazard recognition and supervised performance. Simulation scores alone cannot establish injury reduction.',
			},
			{
				title: 'Production availability',
				body: 'Track equipment hours released from training and any attributable avoided interruptions.',
			},
			{
				title: 'Workforce readiness',
				body: 'Compare onboarding progress and refresher assessment results after a defined retention interval.',
			},
			{
				title: 'Scalable training delivery',
				body: 'Track cost per learner, utilization, support, and content revision effort across sites.',
			},
		],
	},
	ctaAr: {
		heading: 'Guide technicians with AR maintenance and repair',
		body: 'Deploy approved service steps, component references, and contextual 3D guidance on tablets or wearables — without bypassing isolation or supervision requirements.',
		cta: { href: '/contact/', label: 'Hire an AR Developer' },
		image: '/manufacturing/images/cta-ar.webp',
		imageAlt: 'Augmented reality machine maintenance guidance',
	},
	process: {
		eyebrow: 'Development process',
		title: 'Our industrial AR/VR development process',
		steps: [
			{
				n: '01',
				title: 'Discover',
				body: 'Define priority tasks, success metrics and approved procedures. Deliver a scope and requirements summary.',
			},
			{
				n: '02',
				title: 'Design',
				body: 'Map scenarios, select hardware and review an interactive prototype with your team.',
			},
			{
				n: '03',
				title: 'Develop',
				body: 'Build optimized models, simulation logic, interfaces and agreed connections. Deliver a testable application.',
			},
			{
				n: '04',
				title: 'Validate',
				body: 'Check SME-approved task accuracy, usability, accessibility and device performance against acceptance criteria.',
			},
			{
				n: '05',
				title: 'Deploy',
				body: 'Launch a site pilot, hand over documentation and plan training, support and rollout using measured results.',
			},
		],
	},
	enterprise: {
		eyebrow: 'Enterprise technology',
		title: 'Industrial XR technology and enterprise integration',
		lead: 'Build around your existing CAD, approved procedures, device policies and reporting requirements. We assess the runtime, content pipeline and enterprise interfaces together, so a pilot can be evaluated before wider rollout.',
		flow: [
			{
				n: '01 / Input',
				title: 'Approved content',
				items: ['CAD / 3D assets', 'SOPs / training data'],
			},
			{
				n: '02 / Application',
				title: 'XR experience',
				items: ['3D runtime / interaction', 'Scenario logic / assessment'],
			},
			{
				n: '03 / Delivery',
				title: 'Supported devices',
				items: ['VR / MR headsets', 'Tablets / desktop'],
			},
		],
		integrations:
			'Optional integrations: LMS · ERP · MES · approved IoT data    Identity · access controls · telemetry · versioning',
		pillars: [
			{
				title: 'Content & runtime',
				body: 'Prepare optimized 3D models from approved CAD. Select Unity, Unreal Engine or WebXR based on interaction, device and distribution needs; evaluate OpenXR for compatible hardware.',
				icon: '/manufacturing/icons/3d-model-digital-twin.svg',
			},
			{
				title: 'Data & integration',
				body: 'Scope LMS completion records, MES or ERP asset context and authorized IoT telemetry. Set identity, permissions, audit and data retention rules; isolate XR from production controls unless specifically approved.',
				icon: '/manufacturing/icons/enterprise-system-integration.svg',
			},
			{
				title: 'Device & deployment',
				body: 'Select hardware for tracking, PPE compatibility, accessibility and connectivity. Plan device management, offline fallbacks, update distribution and performance testing.',
				icon: '/manufacturing/icons/project-validation-checklist.svg',
			},
		],
		note: 'For connected digital twins, see NIST manufacturing digital twin standards. Platform and integration choices are confirmed during discovery.',
	},
	planning: {
		eyebrow: 'Project planning',
		title: 'Industrial AR/VR project cost and timeline',
		lead: 'A single equipment module and a multi-site XR platform require different budgets. Scope the first workflow and acceptance criteria before pricing. Choose fixed-price delivery for defined requirements or hourly/dedicated support for evolving programs. Include devices, validation and ongoing maintenance in the budget.',
		items: [
			{
				title: 'Content and fidelity',
				body: 'CAD readiness, asset count, animation, equipment behavior and visual detail.',
			},
			{
				title: 'Scenario complexity',
				body: 'Workflows, branching decisions, assessment rules, roles and languages.',
			},
			{
				title: 'Hardware and rollout',
				body: 'Devices, connectivity, device management, hygiene and number of sites.',
			},
			{
				title: 'Integration and validation',
				body: 'Enterprise APIs, security review, SME validation, acceptance tests and updates.',
			},
		],
	},
	whyChoose: {
		eyebrow: 'Why EuphoriaXR',
		title: 'Why choose EuphoriaXR for industrial AR/VR development?',
		lead: 'Custom immersive software engineering, 3D production, and cross-platform experience design — from equipment visualization to interactive simulation.',
		items: [
			{
				title: 'Equipment-specific 3D production',
				body: 'Interactive assets around your machinery and CAD, with modeling, texturing, rigging, and animation capabilities.',
				icon: '/manufacturing/icons/manufacturing-factory.svg',
			},
			{
				title: 'Cross-platform XR engineering',
				body: 'Unity, Unreal Engine, and WebXR delivery across Meta Quest, WebGL, Android, and compatible industrial devices.',
				icon: '/manufacturing/icons/vr-headset.svg',
			},
			{
				title: 'Scenario design and assessment',
				body: 'Practice sequences, interactions, performance metrics, and acceptance tests before scaling across your workforce.',
				icon: '/manufacturing/icons/workforce-training.svg',
			},
			{
				title: 'Development through deployment',
				body: 'Device compatibility, testing, documentation, content updates, and a defined handoff for your team.',
				icon: '/manufacturing/icons/enterprise-system-integration.svg',
			},
		],
	},
	caseStudies: {
		eyebrow: 'Relevant experience',
		title: 'Relevant XR development experience',
		lead: 'Published projects that demonstrate technical simulation, interactive 3D, and scenario design — related aviation and public-safety examples, not manufacturing deployments.',
		items: [
			{
				title: 'ICAO Aircraft Training Application',
				body: 'Interactive aircraft environment for component familiarization on Meta Quest, WebGL, and Android — capabilities relevant to industrial equipment visualization.',
				image: '/manufacturing/images/case-icao.webp',
				href: '/portfolio/',
			},
			{
				title: 'Street Smart VR Safety Experience',
				body: 'Road-safety activation combining 360-degree footage, computer-generated environments, and gaze-based interaction for scenario-based safety awareness.',
				image: '/manufacturing/images/case-street-smart.webp',
				href: '/portfolio/',
			},
		],
	},
	bottomCta: {
		heading: "Let's build your industrial XR solution",
		body: 'Tell us which manufacturing workflow you want to improve. We will help select the right XR approach, scope a pilot, and discuss technical requirements, deliverables, and budget.',
		cta: { href: '/contact/', label: 'Define your project goals' },
		image: '/manufacturing/images/bottom-cta.webp',
		imageAlt: 'Industrial mixed reality manufacturing concept',
	},
	stats: [
		{ value: '300+', label: 'Successful Projects' },
		{ value: '98%', label: 'Success Rate' },
		{ value: '90+', label: 'Pro Team Members' },
		{ value: '10+', label: 'Years of Experience' },
	],
	faqs: [
		{
			question: 'How are AR and VR used in manufacturing?',
			answer:
				'AR provides digital guidance during physical tasks, while VR recreates equipment and procedures for practice. Manufacturers use both for training, maintenance, assembly, inspection, and visualization.',
		},
		{
			question: 'What is the difference between AR, VR and MR in industrial operations?',
			answer:
				'AR overlays information on the physical world. VR immerses a user in a simulated environment. MR enables interaction with digital objects anchored to physical space. Select based on task fidelity, mobility, and operating conditions.',
		},
		{
			question: 'How can virtual reality improve manufacturing training?',
			answer:
				'VR enables repeatable practice with feedback, including rare faults or changeovers that are hard to reproduce on demand. Assess sequence accuracy and knowledge retention, then verify transfer through supervised real-world performance.',
		},
		{
			question: 'Can augmented reality assist with equipment maintenance?',
			answer:
				'Yes. AR can display approved service steps, component references, and inspection prompts on tablets or wearables. Design for offline access and PPE — AR must not bypass isolation procedures or required supervision.',
		},
		{
			question: 'How do industrial digital twins work?',
			answer:
				'An industrial digital twin is a digital representation linked to information about a physical asset or process. It can combine geometry, machine states, and sensor data. A static 3D model alone is not a digital twin.',
		},
		{
			question: 'Can XR integrate with ERP, MES or LMS platforms?',
			answer:
				'Yes, where system interfaces and permissions support the connection. An LMS can receive completion records; ERP or MES can provide approved asset and workflow data. We evaluate APIs, security, and reporting during discovery.',
		},
		{
			question: 'How much does a custom industrial AR/VR solution cost?',
			answer:
				'Pricing depends on 3D assets, scenario complexity, devices, integrations, and validation. Start with a defined pilot and request a scoped estimate. Hardware and rollout costs should be included separately.',
		},
		{
			question: 'How long does an industrial VR simulation take to develop?',
			answer:
				'Schedule depends on CAD availability, fidelity, interaction count, integrations, and SME review cycles. A single-workflow pilot generally requires less time than a connected multi-site system.',
		},
		{
			question: 'What hardware is required for industrial XR applications?',
			answer:
				'Options include standalone or PC-connected VR headsets, AR/MR wearables, tablets, and desktop experiences. Choose based on mobility, PPE compatibility, tracking, hygiene, accessibility, and IT policies.',
		},
		{
			question: 'Can VR safety training replace conventional workplace safety training?',
			answer:
				'No, not automatically. VR can supplement workplace safety training, but employers must satisfy applicable OSHA requirements. Have your EHS team review the relevant standard before deployment.',
		},
	],
	faqLead:
		'Practical answers about industrial XR for manufacturing training, maintenance, digital twins, hardware, cost, and safety.',
	talk: {
		title: "Let's Build Your Industrial XR Experience",
		subRest: ' on manufacturing AR/VR development.',
	},
} as const;
