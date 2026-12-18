export const energySlug = 'industries/energy';

export function isEnergyPage(slug: string) {
	return slug === energySlug;
}

const asset = {
	icon: (name: string) => `/energy/icons/${name}.svg`,
	image: (name: string) => `/energy/images/${name}.webp`,
};

export const energyPage = {
	heroTitle: 'AR VR Solutions for the Energy Oil and Gas Industry',
	summary:
		'Build custom immersive training, operational guidance and energy infrastructure visualization with EuphoriaXR. We develop AR, VR and XR applications for oil and gas operators, utilities, renewable energy companies and technical teams.',
	heroCta: { href: '/contact/', label: 'Discuss your energy XR project' },
	heroImage: asset.image('virtual-reality-oil-gas-hse-safety-training'),
	capabilityStrip: {
		heading: 'Immersive technology, built for energy.',
		body: 'Explore our published development capabilities.',
		items: [
			{
				title: 'Augmented reality',
				icon: asset.icon('ar-equipment-identification'),
			},
			{
				title: 'Virtual reality',
				icon: asset.icon('virtual-reality-headset'),
			},
			{
				title: 'Custom XR development',
				icon: asset.icon('custom-xr-development'),
			},
			{
				title: 'Energy training',
				icon: asset.icon('energy-training-target'),
			},
		],
	},
	why: {
		eyebrow: 'The industry',
		title: 'Custom AR, VR & XR Development for Energy, Oil and Gas',
		titleLine1: 'Custom AR, VR & XR Development for Energy,',
		titleLine2: 'Oil and Gas',
		paragraphs: [
			'EuphoriaXR develops custom augmented reality (AR), virtual reality (VR) and extended reality (XR) applications for energy companies. We combine immersive experience design, real-time 3D environments and software engineering to support workforce training, equipment understanding, field assistance and infrastructure visualization.',
			'Whether you need a refinery training simulator, an interactive asset model, an AR maintenance interface or a renewable energy technology demonstration, we tailor development to your facilities, workforce, devices and operating requirements. Work with our team to define a focused pilot, validate the experience with subject matter experts and plan an enterprise rollout around measurable objectives.',
		],
		image: asset.image('custom-energy-xr-infrastructure-visualization'),
		imageAlt: 'Energy specialists reviewing custom XR infrastructure visualization',
	},
	challenges: {
		eyebrow: 'Industry challenges',
		title: 'Energy Industry Challenges We Help Solve',
		lead: 'Commission immersive technology around your people, assets and operating priorities.',
		items: [
			{
				title: 'High-risk working environments',
				body: 'Rehearse hazard awareness and site-approved decisions in controlled digital scenarios away from live operations.',
				icon: asset.icon('energy-safety-shield'),
			},
			{
				title: 'Complex energy equipment',
				body: 'Make large, technical assets easier to understand with interactive 3D models and guided familiarization.',
				icon: asset.icon('3d-energy-asset-visualization'),
			},
			{
				title: 'Remote and offshore operations',
				body: 'Connect authorized teams through spatial collaboration and clear digital information interfaces.',
				icon: asset.icon('energy-network-collaboration'),
			},
			{
				title: 'Inconsistent workforce training',
				body: 'Standardize approved learning scenarios across roles, facilities and supported devices.',
				icon: asset.icon('energy-workforce'),
			},
			{
				title: 'Limited infrastructure visibility',
				body: 'Present complex asset layouts and selected operational information through visual interfaces.',
				icon: asset.icon('energy-processing-plant'),
			},
			{
				title: 'Complex technology communication',
				body: 'Demonstrate energy systems and technical products through immersive, interactive presentations.',
				icon: asset.icon('immersive-energy-experience'),
			},
		],
	},
	solutions: {
		eyebrow: 'Our solutions',
		title: 'AR & VR Development Solutions for Energy and Oil & Gas',
		lead: 'Build a focused training application, an enterprise visualization tool or an immersive technology demonstration.',
		items: [
			{
				title: 'VR oil and gas safety and HSE training',
				body: 'Prepare employees for site-specific hazards with immersive health, safety and environment (HSE) training. We develop virtual inductions, hazard recognition exercises and role-based awareness scenarios around your approved procedures. Digital assessments can capture agreed decisions, completion and knowledge checks. Your qualified safety specialists validate the content and learning requirements; the application supports existing safety programs and does not certify regulatory compliance.',
				image: asset.image('virtual-reality-oil-gas-hse-safety-training'),
			},
			{
				title: 'VR emergency response training simulations',
				body: 'Develop scenario-based virtual environments for emergency preparedness, evacuation awareness and team decision-making exercises. We build facility representations, realistic event cues, branching interactions and structured feedback around approved emergency plans. Instructor-led or individual training formats can be selected to match your program. Simulations complement required drills and supervised practice, rather than replacing emergency procedures or qualified instruction.',
				image: asset.image('vr-energy-emergency-preparedness-training'),
			},
			{
				title: 'VR equipment training and workforce onboarding',
				body: 'Introduce new staff, contractors and technical teams to facility layouts, equipment components and approved work processes before supervised field practice. We develop interactive models of pumps, turbines, compressors and other equipment, with role-specific walkthroughs and learning checkpoints. Use your approved CAD models, manuals and specialist-reviewed training content. We can scope configurable scenarios for repeatable training across multiple sites.',
				image: asset.image('virtual-reality-refinery-equipment-training'),
			},
			{
				title: 'AR maintenance, inspection and field assistance',
				body: 'Put relevant equipment information and approved digital guidance within reach of authorized personnel. We develop AR interfaces for compatible tablets, phones and smart glasses, including asset identification, inspection documentation and access to approved instructions. Data access, tracking accuracy, device suitability and the work environment are evaluated during discovery. Applications supplement existing maintenance workflows and physical checks; use in restricted areas requires site-approved hardware and procedures.',
				image: asset.image('augmented-reality-energy-equipment-inspection'),
			},
			{
				title: 'Mixed reality remote expert collaboration',
				body: 'Connect distributed engineering and support teams using interactive spatial models, shared annotations and approved remote assistance workflows. We develop mixed reality experiences suited to technical reviews, equipment familiarization and collaborative troubleshooting in appropriate environments. Scope connectivity, session access, supported devices, permissions and content management with your team. The application is a communication aid, not a replacement for competent on-site personnel or authorized operating decisions.',
				image: asset.image('mixed-reality-energy-remote-expert-collaboration'),
			},
			{
				title: 'Energy digital twins and 3D asset visualization',
				body: 'Create interactive virtual representations of refineries, power plants, offshore sites or renewable energy assets from approved engineering models and facility information. We develop navigable 3D interfaces for training, technical reviews and stakeholder presentations. A connected digital twin can display authorized asset data where suitable interfaces and validation are available. Live synchronization, predictive models and engineering simulation require distinct scope, data quality and specialist verification.',
				image: asset.image('energy-refinery-digital-twin-visualization'),
			},
			{
				title: 'XR training for power utilities and renewable energy',
				body: 'Build immersive workforce learning applications for wind, solar, generation and electricity distribution organizations. We develop virtual asset familiarization, facility orientation, procedure awareness and supervisor-defined decision scenarios using content provided by technical specialists. This approach can help dispersed teams access consistent training environments. The application supports supervised qualifications and practical training; it does not authorize work on energized systems or equipment.',
				image: asset.image('virtual-reality-renewable-wind-energy-training'),
			},
			{
				title: 'Immersive energy data and sustainability visualization',
				body: 'Present approved energy production, consumption, environmental metrics and infrastructure information through interactive 3D interfaces. We can develop spatial dashboards, facility visualizations and accessible stakeholder presentations for supported headsets, screens or browsers. Your team controls the source datasets, definitions and disclosure requirements. Live data integration and analytical functionality are scoped separately; visualizations communicate validated information rather than guarantee environmental or operational outcomes.',
				image: asset.image('immersive-energy-data-sustainability-visualization'),
			},
			{
				title: 'Immersive energy product demonstrations and exhibitions',
				body: 'Show equipment and technology that is difficult to transport or explain with conventional presentations. We develop interactive 3D product demonstrations, virtual facility tours, AR previews and VR brand experiences for energy suppliers, exhibition agencies and enterprise sales teams. Scope the user journey, approved claims, brand assets, platform and event deployment around your audience. Our Total PARCO work illustrates how immersive development can support energy-related product storytelling.',
				image: asset.image('immersive-energy-technology-exhibition-demonstration'),
			},
		],
	},
	sectors: {
		eyebrow: 'Who we work with',
		title: 'Energy Businesses We Develop XR Solutions For',
		lead: 'We tailor immersive applications to the distinct facilities, users and technology requirements across the energy value chain.',
		items: [
			{
				title: 'Upstream oil and gas operators',
				body: 'Create facility familiarization, HSE awareness and virtual equipment learning experiences for exploration and production teams.',
				icon: asset.icon('oil-gas-platform'),
			},
			{
				title: 'Midstream transportation and storage',
				body: 'Develop asset visualization, technical onboarding and approved workflow learning for transport and storage operators.',
				icon: asset.icon('energy-pipeline'),
			},
			{
				title: 'Refineries and petrochemical companies',
				body: 'Build immersive training and interactive equipment models around approved site procedures and technical information.',
				icon: asset.icon('energy-processing-plant'),
			},
			{
				title: 'Power generation and utilities',
				body: 'Develop facility visualization, workforce preparation and interactive technical learning for generation and distribution environments.',
				icon: asset.icon('power-utility-electricity'),
			},
			{
				title: 'Renewable energy developers',
				body: 'Build immersive asset familiarization, technology demonstrations and visual stakeholder communication for renewable projects.',
				icon: asset.icon('renewable-wind-energy'),
			},
			{
				title: 'Equipment manufacturers and EPC contractors',
				body: 'Create 3D product presentations, virtual facility walkthroughs and technical demonstrations for customers and project teams.',
				icon: asset.icon('3d-energy-asset-visualization'),
			},
		],
	},
	portfolio: {
		eyebrow: 'Portfolio',
		title: 'Real Energy-Sector XR Experience: Total PARCO',
		lead: 'A completed energy-related product launch and brand engagement project from our published portfolio.',
		items: [
			{
				client: 'Total PARCO',
				title: 'Immersive VR Product Launch & Brand Experience',
				body: 'Total PARCO sought an interactive way to launch its Quartz Robo automotive lubricant product line. EuphoriaXR worked with the brand and its agency to create a gamified immersive environment, including a distinctive virtual storyline, 3D vehicles and branded locations. Visitors could interact with the product experience and compete for points. The published project describes a successful in-person activation; it illustrates energy-sector product storytelling, not oilfield operational training.',
				tags: 'Immersive storytelling · Branded 3D environments · Interactive event experience',
				icon: asset.icon('virtual-reality-headset'),
				href: 'https://euphoriaxr.com/work/total-parco-virtual-reality-experience/',
				cta: 'View the case study',
			},
		],
		highlights: [
			{
				title: 'Immersive storytelling',
				body: 'Custom narrative and interactive mechanics supported product discovery.',
				icon: asset.icon('immersive-energy-experience'),
			},
			{
				title: 'Branded 3D environments',
				body: 'Virtual cars, fuel stations and other brand-related environments helped make the experience engaging.',
				icon: asset.icon('3d-energy-asset-visualization'),
			},
			{
				title: 'Interactive event experience',
				body: 'The VR format enabled consumers to participate in a gamified product launch.',
				icon: asset.icon('energy-performance-analytics'),
			},
		],
		cta: { href: '/portfolio/', label: 'Explore our full portfolio' },
	},
	midCta: {
		heading: 'Ready to Build Your Energy XR Solution?',
		body: 'Share your training, visualization or technology demonstration requirements. We will help define the right platform, scope and pilot approach.',
		href: '/contact/',
		label: 'Discuss your energy XR project',
		image: asset.image('enterprise-energy-xr-system-integration'),
		imageAlt: 'Enterprise energy XR system integration for facility and training rollout',
	},
	benefits: {
		eyebrow: 'Business outcomes',
		title: 'Business Benefits of AR and VR in Energy, Oil and Gas',
		lead: 'Define project goals and a measurement plan with your technical and operational stakeholders.',
		items: [
			{
				title: 'Workplace safety awareness',
				body: 'Give employees opportunities to recognize hazards and rehearse approved decisions in controlled scenarios.',
				icon: asset.icon('energy-safety-shield'),
			},
			{
				title: 'Consistent onboarding',
				body: 'Standardize facility orientation and learning content for new employees and contractors.',
				icon: asset.icon('energy-workforce'),
			},
			{
				title: 'Repeatable technical training',
				body: 'Offer guided digital practice around role-specific scenarios and expert-reviewed procedures.',
				icon: asset.icon('repeatable-energy-training'),
			},
			{
				title: 'Reduced training disruption',
				body: 'Introduce selected equipment concepts away from live operating environments.',
				icon: asset.icon('energy-training-target'),
			},
			{
				title: 'Equipment understanding',
				body: 'Make technical components and their relationships easier to explore using interactive 3D models.',
				icon: asset.icon('3d-energy-asset-visualization'),
			},
			{
				title: 'Infrastructure visibility',
				body: 'Present complex layouts and selected data through navigable digital facility views.',
				icon: asset.icon('energy-processing-plant'),
			},
			{
				title: 'Scalable learning',
				body: 'Adapt digital content and supported device deployments for multiple teams and facilities.',
				icon: asset.icon('renewable-wind-energy'),
			},
			{
				title: 'Measurable program outcomes',
				body: 'Capture agreed training and interaction metrics for learning evaluation and pilot reviews.',
				icon: asset.icon('energy-performance-analytics'),
			},
		],
		outcomes: {
			title: 'Track agreed project outcomes',
			lead: 'Set the measurement plan before development.',
			items: [
				{
					title: 'Training progress',
					body: 'Completion, assessment scores and scenario decisions.',
				},
				{
					title: 'Field assistance',
					body: 'Approved workflow usage, feedback and task verification.',
				},
				{
					title: 'Technology adoption',
					body: 'User participation, device readiness and pilot acceptance.',
				},
			],
		},
	},
	tech: {
		eyebrow: 'Technology and platforms',
		title: 'Technologies Powering Our Energy XR Solutions',
		lead: 'Choose the right development platforms around training fidelity, device safety, asset data and deployment needs.',
		items: [
			{
				icon: asset.icon('virtual-reality-headset'),
				title: 'Virtual reality and simulators',
				body: 'Meta Quest, OpenXR and compatible simulators for controlled learning spaces.',
			},
			{
				icon: asset.icon('ar-equipment-identification'),
				title: 'Mobile AR and smart glasses',
				body: 'ARKit, ARCore and approved wearable or handheld device options.',
			},
			{
				icon: asset.icon('interactive-energy-data-display'),
				title: 'Mixed reality and spatial computing',
				body: 'Interactive spatial interfaces and shared 3D models on compatible platforms.',
			},
			{
				icon: asset.icon('interactive-energy-data-display'),
				title: 'WebAR and WebVR',
				body: 'Browser-based interactive visualization for supported devices and contexts.',
			},
			{
				icon: asset.icon('3d-energy-asset-visualization'),
				title: 'Real-time 3D development',
				body: 'Unity, Unreal Engine and optimized technical models and environments.',
			},
			{
				icon: asset.icon('energy-processing-plant'),
				title: 'Digital twin visualization',
				body: 'Facility models with scoped data interfaces and update rules.',
			},
			{
				icon: asset.icon('custom-xr-development'),
				title: 'AI-enabled assistance',
				body: 'Optional adaptive learning or governed knowledge assistance using approved content.',
			},
			{
				icon: asset.icon('energy-quality-validation'),
				title: 'Mobile and desktop applications',
				body: 'Custom supervisor, learner and operational visualization interfaces.',
			},
		],
	},
	enterprise: {
		eyebrow: 'Enterprise integration',
		title: 'Enterprise Energy XR Integration & Deployment',
		lead: 'We scope integration around your enterprise architecture, operational technology (OT) security requirements, authorized access and site conditions. The XR application is not a safety-critical control system.',
		image: asset.image('enterprise-energy-xr-system-integration'),
		imageAlt: 'Enterprise energy XR integration across facility systems and training environments',
		items: [
			'Enterprise Asset Management (EAM) and CMMS: approved asset records and maintenance documentation',
			'Learning Management Systems (LMS): agreed learning records, completion and assessment events',
			'CAD, BIM and technical models: optimized visual assets with approved source information',
			'Industrial IoT and SCADA data: authorized, read-only or isolated visualization interfaces where permitted; no direct control of safety-critical equipment',
			'Device suitability: safe-use environments, PPE compatibility, hazardous-location approvals where required and site authorization',
			'Multi-site rollout: authentication, device management, data governance, testing, offline requirements where feasible and agreed support',
		],
	},
	process: {
		eyebrow: 'Our development process',
		title: 'Our Energy AR & VR',
		titleLine2: 'Development Process',
		lead: 'Move from your business objectives to a validated immersive application and practical rollout plan.',
		steps: [
			{
				n: '01',
				title: 'Discovery and operational assessment',
				body: 'Define users, facilities, learning goals, relevant assets, operational constraints, systems and target measures.',
			},
			{
				n: '02',
				title: 'Solution strategy and prototyping',
				body: 'Select target devices and interactions, then prototype a representative experience with stakeholders.',
			},
			{
				n: '03',
				title: '3D environment and asset creation',
				body: 'Prepare optimized equipment models, facility environments, interactions and approved technical content.',
			},
			{
				n: '04',
				title: 'Custom XR development and integration',
				body: 'Build application functionality, user interfaces, data connections and agreed security and reporting features.',
			},
			{
				n: '05',
				title: 'Testing and pilot implementation',
				body: 'Validate device performance, usability, site constraints and technical accuracy against the agreed acceptance criteria.',
			},
			{
				n: '06',
				title: 'Deployment and ongoing support',
				body: 'Plan handover, device rollout, documentation, content updates and support within the approved delivery scope.',
			},
		],
	},
	whyChoose: {
		eyebrow: 'Why EuphoriaXR',
		title: 'Why Choose EuphoriaXR for Energy XR Development?',
		lead: 'Work with a custom development partner that connects immersive technology, technical content and enterprise requirements.',
		agency: {
			label: 'Explore EuphoriaXR development services',
			href: '/services/augmented-reality-development-company/',
		},
		items: [
			{
				title: 'Relevant energy-sector experience',
				body: 'Our published Total PARCO project demonstrates immersive development for an energy-related product launch.',
				icon: asset.icon('oil-gas-platform'),
			},
			{
				title: 'Custom enterprise XR development',
				body: 'Tailor the application to your facility, workforce, equipment, data and user requirements.',
				icon: asset.icon('custom-xr-development'),
			},
			{
				title: 'End-to-end design and engineering',
				body: 'Combine discovery, interaction design, 3D production, development and testing with your technical teams.',
				icon: asset.icon('energy-quality-validation'),
			},
			{
				title: 'High-fidelity technical environments',
				body: 'Build optimized facility and equipment models from approved engineering references and specialist input.',
				icon: asset.icon('3d-energy-asset-visualization'),
			},
			{
				title: 'Cross-platform development',
				body: 'Select supported headsets, mobile devices, spatial interfaces or browser experiences for the use case.',
				icon: asset.icon('interactive-energy-data-display'),
			},
			{
				title: 'Deployment and integration planning',
				body: 'Define security requirements, pilot criteria, rollout and support needs early in the project.',
				icon: asset.icon('energy-network-collaboration'),
			},
		],
	},
	relatedServices: {
		eyebrow: 'Related services',
		title: 'Explore Our Related XR Development Services',
		items: [
			{
				title: 'Augmented reality development',
				body: 'Develop visual guidance, asset information and interactive overlays on supported devices.',
				href: '/services/augmented-reality-development-company/',
			},
			{
				title: 'Virtual reality development',
				body: 'Build immersive environments, simulations and technical experiences.',
				href: '/services/virtual-reality-development-company/',
			},
			{
				title: 'Virtual reality training',
				body: 'Develop role-specific, repeatable learning experiences for enterprise teams.',
				href: '/services/virtual-reality-training/',
			},
			{
				title: 'VR simulators',
				body: 'Create virtual familiarization and scenario-based simulations for technical processes.',
				href: '/services/vr-simulators/',
			},
			{
				title: 'AR glasses development',
				body: 'Scope wearable information interfaces around device and site requirements.',
				href: '/services/smart-glasses-app-development/',
			},
			{
				title: 'Spatial computing development',
				body: 'Explore interactive facility models, technical assets and authorized data in 3D.',
				href: '/services/spatial-computing/',
			},
		],
	},
	bottomCta: {
		heading: "Let's Build Your Next Energy, Oil & Gas XR Solution",
		body: 'Tell us about your energy facility, workforce training program, equipment visualization or immersive demonstration project. We will help define a custom solution around your technical requirements and business goals.',
		cta: { href: '/contact/', label: 'Discuss your project' },
		image: asset.image('enterprise-energy-xr-system-integration'),
		imageAlt: 'Energy XR solution ready for facility training and enterprise deployment',
	},
	faqs: [
		{
			question: 'What AR and VR solutions does EuphoriaXR develop for energy companies?',
			answer:
				'We develop custom VR HSE and workforce training, emergency preparedness simulations, AR field assistance, mixed reality collaboration, 3D energy asset visualization, connected digital twin interfaces and immersive energy product demonstrations. The platform, scope and deployment are tailored to the client’s requirements.',
		},
		{
			question: 'Can you develop custom VR safety training for oil and gas workers?',
			answer:
				'Yes. We can develop scenario-based oil and gas safety training using approved facility information, site procedures and HSE learning objectives. Qualified subject matter experts validate the content, and the application supplements required real-world training and assessment.',
		},
		{
			question: 'How can augmented reality support equipment maintenance and inspection?',
			answer:
				'AR can display approved asset records, documentation and visual references through compatible devices. We can scope asset identification, inspection logging and workflow assistance around authorized data and existing maintenance systems. Appropriate hardware, tracking accuracy, safety controls and site approvals must be assessed.',
		},
		{
			question: 'Can you develop digital twins of refineries and energy facilities?',
			answer:
				'Yes. We can build interactive 3D facility models or connected visualizations of authorized asset data using approved source models and interfaces. A connected digital twin requires defined data synchronization and validation. Engineering analysis, predictions and process optimization are separately scoped.',
		},
		{
			question: 'Do you develop VR training applications for offshore oil and gas facilities?',
			answer:
				'Yes. We can scope virtual offshore facility orientation, equipment familiarization and approved emergency awareness scenarios. Training requirements, facility models, qualified specialist review, safe-use locations and deployment constraints determine the project scope.',
		},
		{
			question: 'Can XR applications integrate with existing energy management systems?',
			answer:
				'Where the client’s systems offer compatible, authorized interfaces, we can scope asset, training and operational data visualization integrations. Our approach accounts for OT security, access restrictions and data accuracy. An immersive application is not intended to directly control safety-critical systems.',
		},
		{
			question: 'Can you develop immersive training for renewable energy companies?',
			answer:
				'Yes. We develop custom virtual environments and learning scenarios for wind, solar and other energy infrastructure, based on approved technical content. Virtual familiarization supports, but does not replace, practical qualifications, supervised training or required work authorization.',
		},
		{
			question: 'Which AR and VR devices are suitable for energy-sector applications?',
			answer:
				'The choice depends on the environment, user interaction, ergonomics, PPE compatibility and hardware approval requirements. VR can suit designated training rooms; field AR may use approved rugged devices or smart glasses. Hazardous locations require equipment suitable for the specific site classification and authorized use.',
		},
		{
			question: 'How much does custom energy XR development cost?',
			answer:
				'Pricing depends on the application complexity, number of scenarios, 3D asset fidelity, device platforms, data integrations, specialist review, testing and support. Share your target use cases, available models, user requirements and budget range for a tailored proposal.',
		},
		{
			question: 'How long does it take to develop an AR or VR solution for energy operations?',
			answer:
				'Timelines vary with project complexity, technical content, asset availability, access requirements, approval cycles and pilot testing. We agree on milestones after discovery and establish a realistic delivery and validation plan for the selected scope.',
		},
	],
	faqLead: 'Direct answers for energy companies, HSE teams, engineering leaders and enterprise procurement.',
	talk: {
		title: "Let's Build Your Next Energy, Oil & Gas XR Solution",
		subRest: ' on energy AR/VR development.',
	},
} as const;
