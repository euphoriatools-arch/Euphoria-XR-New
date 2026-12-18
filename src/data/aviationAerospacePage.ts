export const aviationAerospaceSlug = 'industries/aviation-aerospace';

export function isAviationAerospacePage(slug: string) {
	return slug === aviationAerospaceSlug;
}

const asset = {
	icon: (name: string) => `/aviation-aerospace/icons/${name}.svg`,
	image: (name: string) => `/aviation-aerospace/images/${name}.webp`,
};

export const aviationAerospacePage = {
	heroTitle: 'AR VR Solutions for the Aviation and Aerospace Industry',
	summary:
		'Develop immersive aviation training, interactive aircraft visualization and aerospace engineering experiences with custom AR, VR and XR software. EuphoriaXR works with aviation organizations to turn complex technical requirements into practical digital experiences.',
	heroCta: { href: '/contact/', label: 'Discuss your aviation XR project' },
	heroImage: asset.image('vr-flight-simulation-cockpit-familiarization'),
	capabilityStrip: {
		heading: 'Immersive technology, built for aviation and aerospace.',
		body: 'Explore our published development capabilities.',
		items: [
			{
				title: 'Augmented reality',
				icon: asset.icon('commercial-aircraft'),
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
				title: 'Aviation training',
				icon: asset.icon('aviation-learning'),
			},
		],
	},
	why: {
		eyebrow: 'The industry',
		title: 'Custom AR, VR & XR Development for Aviation and Aerospace',
		titleLine1: 'Custom AR, VR & XR Development for Aviation',
		titleLine2: 'and Aerospace',
		paragraphs: [
			'EuphoriaXR develops custom augmented reality (AR), virtual reality (VR) and extended reality (XR) solutions for airlines, aircraft manufacturers, aviation training institutions, maintenance organizations and aerospace teams. Our services include aircraft familiarization, immersive workforce training, interactive maintenance guides, digital aircraft visualization and virtual cabin experiences.',
			'We bring experience design, 3D asset production and software engineering together to support your defined learning, engineering or passenger engagement objectives. Our ICAO aircraft training project provides relevant aviation experience. We scope each new application around approved technical content, user requirements, target devices and the intended deployment environment.',
		],
		image: asset.image('custom-aviation-aerospace-xr-development'),
		imageAlt: 'Aviation specialists reviewing a custom XR aircraft visualization experience',
	},
	challenges: {
		eyebrow: 'Industry challenges',
		title: 'Solving Aviation & Aerospace Challenges With Immersive Technology',
		lead: 'Choose the right immersive solution for the training, engineering or customer experience your organization needs to deliver.',
		items: [
			{
				title: 'Limited aircraft availability',
				body: 'Enable repeatable virtual familiarization with selected aircraft interiors and components when access to physical assets is limited.',
				icon: asset.icon('commercial-aircraft'),
			},
			{
				title: 'Training accessibility',
				body: 'Provide suitable digital modules that learners can revisit within the instructor-defined curriculum and supported devices.',
				icon: asset.icon('aviation-learning'),
			},
			{
				title: 'Complex technical information',
				body: 'Present approved aircraft systems and component relationships in interactive 3D to complement technical documentation.',
				icon: asset.icon('3d-aircraft-model'),
			},
			{
				title: 'Operational readiness',
				body: 'Rehearse instructor-approved scenarios in controlled digital environments before required practical assessments.',
				icon: asset.icon('aviation-training-safety'),
			},
			{
				title: 'Distributed engineering teams',
				body: 'Support shared prototype reviews and technical discussions using approved digital aircraft or spacecraft models.',
				icon: asset.icon('engineering-collaboration'),
			},
			{
				title: 'Passenger engagement',
				body: 'Communicate airline products, cabin features and airport information with intuitive, accessible immersive experiences.',
				icon: asset.icon('immersive-passenger-experience'),
			},
		],
	},
	solutions: {
		eyebrow: 'Our solutions',
		title: 'AR & VR Development Solutions for Aviation and Aerospace',
		lead: 'Commission a focused training application, an immersive engineering experience or a connected digital program across your organization.',
		items: [
			{
				title: 'VR flight simulation and cockpit familiarization',
				body: 'We develop custom VR cockpit environments for aircraft layout familiarization, interactive system visualization and instructor-defined learning scenarios. A virtual cockpit can help learners explore an approved aircraft model before using physical training equipment. We scope fidelity, interaction design, headset compatibility and feedback around the training objective. These experiences complement approved flight training; regulatory qualification and training credit require separate evaluation and applicable authorization.',
				image: asset.image('vr-flight-simulation-cockpit-familiarization'),
			},
			{
				title: 'Virtual reality cabin crew and safety training',
				body: 'Build interactive virtual cabin environments for crew onboarding, cabin layout familiarity, communication practice and instructor-approved safety scenarios. Our VR development team can create aircraft-specific environments, guided experiences and assessment modes based on the learning objectives supplied by your training experts. Scenario content, assessment criteria and required practical training arrangements remain under your organization’s approved training program.',
				image: asset.image('virtual-reality-cabin-crew-training'),
			},
			{
				title: 'VR aircraft maintenance and MRO training',
				body: 'We build VR training experiences for maintenance, repair and overhaul (MRO) teams that need to familiarize learners with selected aircraft components and approved inspection concepts. Recreate relevant workshop or aircraft environments, develop interactive 3D models and provide guided learning and feedback. Aviation subject-matter experts review the content and acceptance criteria. Virtual training supplements rather than replaces supervised practical instruction, licensing or mandated competency assessments.',
				image: asset.image('vr-aircraft-maintenance-mro-training'),
			},
			{
				title: 'AR aircraft inspection and maintenance assistance',
				body: 'Develop AR maintenance guidance that presents approved component information, contextual references and visual checklists on compatible tablets or smart glasses. We scope content access, tracking reliability, user interface and environmental constraints for the intended maintenance setting. The application must use current authorized technical data and undergo appropriate validation. AR guidance is a support tool, not an independent inspection, certification or airworthiness decision system.',
				image: asset.image('ar-aircraft-inspection-maintenance-guidance'),
			},
			{
				title: 'Airport ground operations and workforce training',
				body: 'We develop interactive training experiences for airport employees, ground handling organizations and operational support teams. Virtual environments can support terminal or apron familiarization, role-based onboarding, communication practice and approved scenario-based learning. Design session length, learner feedback and optional instructor reporting around your workforce requirements. Any operational scenario and evaluation criteria must be reviewed by qualified personnel before deployment.',
				image: asset.image('airport-ground-operations-vr-training'),
			},
			{
				title: 'Aerospace digital twins and virtual engineering',
				body: 'Bring aerospace CAD and 3D assets into interactive environments for prototype reviews, component visualization, design communication and collaborative walkthroughs. A connected digital twin requires defined data sources, asset identity, update logic and validation; a static 3D model alone is not a digital twin. We assess model readiness, confidentiality and integration feasibility before defining the scope for real-time visualization, multi-user review or a data-connected application.',
				image: asset.image('aerospace-digital-twin-virtual-engineering'),
			},
			{
				title: 'Immersive space systems and aerospace visualization',
				body: 'We create interactive 3D and XR experiences that communicate approved spacecraft, satellite and aerospace system concepts to engineers, educators, stakeholders or exhibition audiences. Build virtual walkthroughs, component explainers and mission familiarization concepts around authorized source assets. We assess visual fidelity, interaction complexity and the target device so teams can explore the model and discuss design concepts without implying operational flight qualification.',
				image: asset.image('immersive-space-systems-aerospace-visualization'),
			},
			{
				title: 'Virtual aircraft cabin tours and 3D configurators',
				body: 'Present a proposed aircraft interior or cabin refurbishment with interactive virtual walkthroughs, seating layouts, materials and approved configuration choices. We can build browser-based 3D cabin tours, showroom experiences or VR presentations to support airline planning, aircraft sales and stakeholder review. Configuration rules and available options are supplied by your team, and any proposed cabin configuration remains subject to the relevant technical approval process.',
				image: asset.image('virtual-aircraft-cabin-3d-configurator'),
			},
			{
				title: 'Immersive airline and airport passenger experiences',
				body: 'Create AR and VR experiences for airline product presentations, airport visitor information, passenger engagement and aerospace exhibitions. We develop mobile AR, accessible web experiences and interactive digital content around your audience, location and brand. Wayfinding concepts require verified location information and usability testing; immersive content should complement official signage and accessibility provisions. Optional engagement analytics and campaign integrations can be scoped during discovery.',
				image: asset.image('augmented-reality-airport-passenger-experience'),
			},
		],
	},
	sectors: {
		eyebrow: 'Who we work with',
		title: 'Aviation & Aerospace Organizations We Develop XR Solutions For',
		lead: 'Our development approach adapts to your organization, approved content, users and the environments in which the experience will run.',
		items: [
			{
				title: 'Airlines and aircraft operators',
				body: 'Support aircraft familiarization, cabin crew training, ground workforce learning and interactive airline product presentations.',
				icon: asset.icon('commercial-aircraft'),
			},
			{
				title: 'Aircraft manufacturers and OEMs',
				body: 'Communicate aircraft designs, review virtual prototypes, demonstrate complex components and present approved cabin configurations.',
				icon: asset.icon('3d-aircraft-model'),
			},
			{
				title: 'Aircraft maintenance and MRO companies',
				body: 'Develop guided digital experiences and VR training modules around authorized technical content and validated inspection objectives.',
				icon: asset.icon('aircraft-maintenance'),
			},
			{
				title: 'Aviation academies and training institutions',
				body: 'Commission interactive classroom supplements and VR familiarization aligned with instructor-defined learning outcomes.',
				icon: asset.icon('aviation-learning'),
			},
			{
				title: 'Airports and ground handling companies',
				body: 'Create role-specific onboarding, terminal familiarization and passenger experiences suitable for supported deployment settings.',
				icon: asset.icon('airport-passenger-access'),
			},
			{
				title: 'Aerospace research and space organizations',
				body: 'Build visualization, virtual concept reviews and educational experiences that communicate authorized aerospace designs and technology.',
				icon: asset.icon('space-systems'),
			},
		],
	},
	portfolio: {
		eyebrow: 'Portfolio',
		title: 'Real-World Aviation XR Development: ICAO',
		lead: 'Explore a completed aviation project from EuphoriaXR’s published portfolio.',
		items: [
			{
				client: 'ICAO',
				title: 'Virtual Reality Aircraft Training App',
				body: 'EuphoriaXR developed an immersive aircraft training application for the International Civil Aviation Organization (ICAO). The experience allows aviation professionals to explore an interactive aircraft environment and review selected virtual cabin modifications, including seat coverings and flooring. The project brought 3D environment production, interactive development and real-time feedback into one experience.',
				tags: 'Interactive aircraft visualization · Immersive training · Meta Quest, WebGL and Android',
				icon: asset.icon('virtual-reality-headset'),
				href: 'https://euphoriaxr.com/work/virtual-reality-app-for-icao-aircraft-training/',
				cta: 'View the ICAO case study',
			},
		],
		highlights: [
			{
				title: 'Interactive aircraft visualization',
				body: 'Explore selected virtual cabin components and modification options.',
				icon: asset.icon('3d-aircraft-model'),
			},
			{
				title: 'Immersive training experience',
				body: 'Engage with a simulated environment designed for aviation professionals.',
				icon: asset.icon('virtual-reality-headset'),
			},
			{
				title: 'Cross-platform delivery',
				body: 'The published project lists Meta Quest, WebGL and Android.',
				icon: asset.icon('interactive-aviation-display'),
			},
		],
		cta: { href: '/portfolio/', label: 'Explore our full portfolio' },
	},
	midCta: {
		heading: 'Planning an Aviation or Aerospace XR Project?',
		body: 'Share your learning objective, aircraft assets, technical requirements and deployment environment. We will help scope an immersive solution around your organization’s needs.',
		href: '/contact/',
		label: 'Discuss your aviation XR project',
		image: asset.image('custom-aviation-aerospace-xr-development'),
		imageAlt: 'Custom aviation XR development review with aircraft visualization',
	},
	benefits: {
		eyebrow: 'Business outcomes',
		title: 'Business Benefits of AR & VR in Aviation and Aerospace',
		lead: 'Agree on measurable outcomes before development. Scope the evaluation around your learning, engineering or passenger engagement objectives.',
		items: [
			{
				title: 'Repeatable learning',
				body: 'Give learners consistent digital scenarios and structured feedback.',
				icon: asset.icon('repeatable-aviation-training'),
			},
			{
				title: 'Accessible familiarization',
				body: 'Make approved digital modules available on suitable devices across selected locations.',
				icon: asset.icon('aviation-learning'),
			},
			{
				title: 'Clearer systems visualization',
				body: 'Explore selected aircraft components and technical concepts in interactive 3D.',
				icon: asset.icon('3d-aircraft-model'),
			},
			{
				title: 'Preparedness for practical training',
				body: 'Use guided virtual practice ahead of required instructor-led training.',
				icon: asset.icon('aviation-training-safety'),
			},
			{
				title: 'Shared engineering reviews',
				body: 'Help teams discuss authorized prototype data through interactive digital models.',
				icon: asset.icon('engineering-collaboration'),
			},
			{
				title: 'Flexible aircraft presentations',
				body: 'Show cabin options or vehicle features without moving physical demonstration assets.',
				icon: asset.icon('interactive-aviation-display'),
			},
			{
				title: 'Passenger engagement',
				body: 'Communicate relevant airline and airport information through meaningful interactions.',
				icon: asset.icon('immersive-passenger-experience'),
			},
			{
				title: 'Measurable performance',
				body: 'Track agreed completion, interaction and approved assessment criteria where appropriate.',
				icon: asset.icon('aviation-training-analytics'),
			},
		],
		outcomes: {
			title: 'Track agreed project outcomes',
			lead: 'Set the measurement plan before development.',
			items: [
				{
					title: 'Learning activity',
					body: 'Module starts, completion and approved assessment criteria.',
				},
				{
					title: 'Model interactions',
					body: 'Selected component views, interior exploration and review activity.',
				},
				{
					title: 'Passenger engagement',
					body: 'Opt-in enquiries and agreed digital experience interactions.',
				},
			],
		},
	},
	tech: {
		eyebrow: 'Technology and platforms',
		title: 'Aviation & Aerospace XR Technologies and Platforms',
		lead: 'We select the software, hardware and interaction approach based on your content, device requirements and authorized deployment environment.',
		items: [
			{
				icon: asset.icon('3d-aircraft-model'),
				title: 'Real-time 3D development',
				body: 'Unity, Unreal Engine, optimized aircraft models, environments and animation.',
			},
			{
				icon: asset.icon('aviation-spatial-computing'),
				title: 'AR and spatial computing',
				body: 'ARKit, ARCore, compatible mobile devices and supported smart glasses.',
			},
			{
				icon: asset.icon('interactive-aviation-display'),
				title: 'Web-based visualization',
				body: 'WebGL, Three.js, WebXR and compatible browsers.',
			},
			{
				icon: asset.icon('virtual-reality-headset'),
				title: 'VR platforms',
				body: 'Meta Quest and supported OpenXR devices, selected for the defined use case.',
			},
		],
	},
	enterprise: {
		eyebrow: 'Enterprise integration',
		title: 'Enterprise Integration & Aviation XR Deployment',
		lead: 'We plan the application around approved source assets, information security, training requirements and the environment in which users will access it.',
		image: asset.image('enterprise-aviation-xr-deployment'),
		imageAlt: 'Enterprise aviation XR deployment across training and operations environments',
		items: [
			'Review authorized CAD and technical documentation before preparing interactive aircraft models',
			'Define content versioning, technical review responsibilities and update requirements',
			'Scope integration with learning management systems, instructor reporting or approved enterprise APIs',
			'Assess device performance, offline requirements, network access and deployment logistics',
			'Agree on data handling, access controls, IP permissions and NDA requirements for confidential aerospace information',
			'Validate training and technical content with qualified experts; identify any required regulatory approvals separately',
		],
	},
	process: {
		eyebrow: 'Our development process',
		title: 'Our Aviation & Aerospace XR',
		titleLine2: 'Development Process',
		lead: 'We establish the intended use, technical dependencies and project acceptance criteria before production begins.',
		steps: [
			{
				n: '01',
				title: 'Discovery and project requirements',
				body: 'Define the business objective, approved learning or visualization scope, users, devices, source assets and technical constraints.',
			},
			{
				n: '02',
				title: 'Experience design',
				body: 'Map the learner or stakeholder journey, create interaction flows and align the experience with your visual and content requirements.',
			},
			{
				n: '03',
				title: 'Aircraft and aerospace 3D production',
				body: 'Review authorized models, prepare geometry, materials and animations, and optimize assets for the selected platform.',
			},
			{
				n: '04',
				title: 'Custom AR and VR development',
				body: 'Build the agreed application, interactive environments, assessment logic and scoped integrations.',
			},
			{
				n: '05',
				title: 'Testing and subject-matter review',
				body: 'Test device performance, accessibility, interaction reliability and content accuracy against agreed criteria with relevant specialists.',
			},
			{
				n: '06',
				title: 'Deployment and ongoing support',
				body: 'Prepare delivery, documentation and handover; agree on software updates, content maintenance and rollout support.',
			},
		],
	},
	whyChoose: {
		eyebrow: 'Why EuphoriaXR',
		title: 'Why Choose EuphoriaXR for Aviation & Aerospace XR Development?',
		lead: 'Partner with a custom immersive development team that understands complex visualization and works with your aviation or aerospace specialists.',
		agency: {
			label: 'XR development for creative agencies',
			href: '/ar-vr-development-solutions-for-creative-agencies/',
		},
		items: [
			{
				title: 'Relevant aviation experience',
				body: 'Our published ICAO aircraft training project demonstrates aviation-focused immersive development and multi-platform delivery.',
				icon: asset.icon('commercial-aircraft'),
			},
			{
				title: 'Purpose-built applications',
				body: 'Develop software around the organization’s approved workflows, objectives and target users.',
				icon: asset.icon('custom-xr-development'),
			},
			{
				title: 'High-fidelity 3D production',
				body: 'Prepare optimized aircraft, cabin and aerospace assets around approved technical references.',
				icon: asset.icon('3d-aircraft-model'),
			},
			{
				title: 'Cross-platform development',
				body: 'Choose VR headsets, mobile AR, web-based experiences or supported spatial devices for the right use case.',
				icon: asset.icon('aviation-spatial-computing'),
			},
			{
				title: 'Collaborative validation',
				body: 'Work with qualified subject-matter experts and your project stakeholders to define and review acceptance criteria.',
				icon: asset.icon('technical-quality-validation'),
			},
			{
				title: 'Enterprise delivery planning',
				body: 'Consider integrations, asset protection, future updates and multi-location rollout in project scoping.',
				icon: asset.icon('engineering-collaboration'),
			},
		],
	},
	relatedServices: {
		eyebrow: 'Related services',
		title: 'Explore Related XR Services & Industries',
		items: [
			{
				title: 'Virtual reality development',
				body: 'Custom immersive simulations, virtual environments and interactive applications.',
				href: '/services/virtual-reality-development-company/',
			},
			{
				title: 'Augmented reality development',
				body: 'Contextual digital content and product visualization for supported devices.',
				href: '/services/augmented-reality-development-company/',
			},
			{
				title: 'Virtual reality training',
				body: 'Scenario-based learning environments with agreed objectives and assessments.',
				href: '/services/virtual-reality-training/',
			},
			{
				title: 'VR simulator development',
				body: 'Custom simulation experiences designed around specific interaction requirements.',
				href: '/services/vr-simulators/',
			},
			{
				title: 'Spatial computing development',
				body: 'Interactive 3D environments for supported spatial computing platforms.',
				href: '/services/spatial-computing/',
			},
			{
				title: 'AR product visualization',
				body: 'Explore technical designs, components and configurations through digital content.',
				href: '/services/augmented-reality-development-company/',
			},
		],
	},
	bottomCta: {
		heading: "Let's Build Your Next Aviation & Aerospace XR Experience",
		body: 'Share your aviation training, aircraft visualization, aerospace engineering or passenger experience brief. We will help assess the right immersive technology, asset requirements, development scope and validation needs.',
		cta: { href: '/contact/', label: 'Discuss your project' },
		image: asset.image('enterprise-aviation-xr-deployment'),
		imageAlt: 'Aviation XR experience ready for enterprise training and deployment',
	},
	faqs: [
		{
			question: 'What are AR and VR solutions for aviation and aerospace?',
			answer:
				'Aviation AR overlays approved digital content on the physical environment, while VR creates interactive virtual environments. EuphoriaXR develops custom XR software for aircraft familiarization, immersive learning, aerospace visualization, virtual cabin experiences and passenger engagement.',
		},
		{
			question: 'How is virtual reality used in aviation training?',
			answer:
				'VR can support cockpit and cabin familiarization, instructor-approved scenario practice, component visualization and workforce onboarding. Training content and assessment criteria must be defined and reviewed by qualified aviation personnel.',
		},
		{
			question: 'Can you develop custom aircraft maintenance training simulations?',
			answer:
				'Yes. We can scope immersive MRO training modules around authorized aircraft data, selected components, approved learning objectives and the intended devices. Technical content must be validated with your subject-matter experts before training use.',
		},
		{
			question: 'Can augmented reality support aircraft inspections?',
			answer:
				'AR can provide access to approved visual references, checklists and component information on supported devices. It is an assistance tool and does not independently determine inspection results, conformity or airworthiness.',
		},
		{
			question: 'Do you develop virtual aircraft cockpit experiences?',
			answer:
				'We can build custom virtual cockpit familiarization experiences and instructor-defined learning scenarios. The level of model fidelity, interaction and device compatibility is determined during discovery. An application is not a qualified flight simulator unless it receives the applicable qualification.',
		},
		{
			question: 'Can VR training replace certified aviation training?',
			answer:
				'Not automatically. VR can supplement approved training programs, but the use of simulation for required credit, evaluation or licensing depends on the applicable rules and approvals. For example, FAA Part 60 governs qualification of flight simulation training devices used for specified training, evaluation and experience.',
		},
		{
			question: 'Can you use our existing aircraft CAD models?',
			answer:
				'Yes, subject to permission, format and technical feasibility. We assess geometry, file structure, materials, confidentiality and optimization requirements before converting models into interactive content for web, AR or VR.',
		},
		{
			question: 'How much does aviation AR or VR development cost?',
			answer:
				'The cost depends on aircraft model complexity, scope, training fidelity, interaction design, target platforms, integrations, hardware, validation needs and support. Send your project brief and budget range for a tailored scope and proposal.',
		},
		{
			question: 'How long does an aerospace XR project take to develop?',
			answer:
				'Timelines vary based on the availability of approved assets, application complexity, subject-matter review, integrations and testing requirements. We agree on milestones and acceptance criteria after evaluating your brief.',
		},
		{
			question: 'Can aviation XR applications integrate with existing learning management systems?',
			answer:
				'Yes, where system capabilities and access allow. We can scope learning data, completion tracking, instructor reports and authorized LMS integrations during discovery. Data protection, architecture and reporting requirements are agreed before development.',
		},
	],
	faqLead:
		'Answers to common questions from aviation organizations, training institutions, MRO teams and aerospace businesses.',
	talk: {
		title: "Let's Build Your Next Aviation & Aerospace XR Experience",
		subRest: ' on aviation AR/VR development.',
	},
} as const;
