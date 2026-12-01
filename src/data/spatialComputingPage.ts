export const spatialComputingServiceSlug = 'services/spatial-computing';

export const spatialComputingPage = {
	heroImage: '/spatial-computing/images/01-spatial-computing-development-services-hero.webp',
	heroEyebrow: 'Technology / Spatial Computing',
	heroLines: ['Spatial Computing', 'Development Services'] as const,
	summary:
		'Build digital experiences that work in the real world. Euphoria XR designs and develops spatial applications for intuitive 3D interactions, immersive workflows and connected digital products.',
	heroCtas: [
		{ href: '/contact/', label: 'Discuss your project' },
		{ href: '/portfolio/', label: 'Explore our work' },
	] as const,
	intro: {
		eyebrow: 'Overview',
		title: 'When digital information understands space.',
		body: 'Spatial computing combines digital content with three-dimensional space so people can explore, interact with or understand information in context. Experiences may use mobile AR, headsets, cameras, tracking and 3D software.',
		bodyExact:
			'It gives users a way to explore information at its relevant scale and location. For businesses, that can mean visualizing a product before purchase, rehearsing a task or reviewing a virtual model of a physical asset.',
		pillars: [
			{
				label: 'Sense',
				body: 'Tracking, cameras, depth sensors and movement data.',
				icon: '/spatial-computing/icons/services/08-spatial-mapping-and-scanning.svg',
			},
			{
				label: 'Understand',
				body: 'Planes, anchors, scene geometry and optional object recognition.',
				icon: '/spatial-computing/icons/services/04-spatial-ai-computer-vision.svg',
			},
			{
				label: 'Interact',
				body: 'Gesture, gaze, controller, touch or voice as the platform supports.',
				icon: '/spatial-computing/icons/services/07-spatial-hand-interaction.svg',
			},
			{
				label: 'Render & connect',
				body: '3D graphics, spatial audio, app logic and secure data exchange.',
				icon: '/spatial-computing/icons/services/03-real-time-3d-rendering.svg',
			},
		],
	},
	services: {
		eyebrow: 'Strategy / Design / Engineering / Solutions',
		title: 'From strategy to deployment',
		lead: 'Whether you need a product discovery engagement, a prototype, a production app or an enterprise integration, we define the scope around the outcome and the environment.',
		pillars: [
			{
				title: 'Strategy',
				body: 'Make the right technical and product decisions before development begins.',
				icon: '/spatial-computing/icons/services/06-spatial-computing-strategy.svg',
				points: [
					'Product discovery & use-case strategy',
					'Technology and device feasibility',
					'Spatial MVP & prototype planning',
					'Spatial UX research & user journeys',
					'Success criteria & delivery planning',
					'Enterprise implementation roadmap',
				],
			},
			{
				title: 'Design',
				body: 'Design experiences around people, movement, depth, context and comfort.',
				icon: '/spatial-computing/icons/services/09-spatial-product-design.svg',
				points: [
					'Spatial product design & UX/UI',
					'3D interaction design',
					'Define spatial layout, navigation and interaction patterns',
					'Spatial prototyping and testing',
					'Accessibility & comfort evaluation',
					'Design system & developer handoff',
				],
			},
			{
				title: 'Engineering',
				body: 'Build reliable experiences that fit your target hardware and business workflow.',
				icon: '/spatial-computing/icons/services/05-spatial-application-development.svg',
				points: [
					'AR, VR & mixed reality engineering',
					'Apple Vision Pro / visionOS development',
					'Meta Quest & Android XR development',
					'Spatial mapping, tracking & anchoring',
					'World capture, 3D assets & rendering',
					'Spatial AI and computer vision',
					'QA, deployment & ongoing maintenance',
				],
			},
			{
				title: 'Solutions',
				body: 'Connect immersive experiences to the decisions, workflows and systems that matter.',
				icon: '/spatial-computing/icons/services/02-enterprise-spatial-solutions.svg',
				points: [
					'Digital twins & operational simulations',
					'Immersive learning & training',
					'Remote collaboration & guided workflows',
					'Virtual showrooms & contextual commerce',
					'Enterprise API & data integration',
					'Edge and cloud computing architecture',
				],
			},
		],
		cta: { href: '/contact/', label: 'Find the right service' },
	},
	productDesign: {
		eyebrow: 'Spatial product design',
		title: 'Designed for people, not simply for headsets.',
		body: 'We design spatial interfaces that respect depth, scale and the physical environment. The goal is to make interactions understandable, comfortable and useful.',
		points: [
			'Research real user tasks and constraints',
			'Define spatial layout, navigation and interaction patterns',
			'Prototype in representative environments',
			'Test accessibility, readability, reach and motion',
		],
		image: '/spatial-computing/images/02-spatial-product-design-collaboration.webp',
		imageAlt: 'Spatial interface design collaboration in a studio',
		cta: { href: '/contact/', label: 'Plan a spatial prototype' },
	},
	work: {
		eyebrow: 'Selected Work',
		title: 'Published spatial and immersive work',
		lead: 'Our published work spans AR, VR and AI-related immersive experiences. We combine product thinking, real-time technology and deployment planning.',
		items: [
			{
				title: 'Inner Voyage VR — cardiac simulation',
				meta: 'Healthcare · VR',
				body: 'An interactive medical-learning experience for Meta Quest 3 uses spatial heart models and visual exploration.',
				image: '/spatial-computing/images/05-immersive-training-and-learning-medical-simulation.webp',
				href: '/portfolio/',
			},
			{
				title: 'Harbinger — WebAR glove sizing',
				meta: 'Retail · WebAR',
				body: 'A browser-based measurement tool designed to help shoppers choose glove sizes, with company-reported 95% accuracy.',
				image: '/spatial-computing/images/03-interactive-product-visualization-augmented-reality.webp',
				href: '/portfolio/',
			},
			{
				title: 'Spatial collaboration & visualization',
				meta: 'Enterprise · Collaboration',
				body: 'Shared spatial viewpoints for design review, annotations and guided remote workflows.',
				image: '/spatial-computing/images/06-spatial-collaboration-and-visualization-studio.webp',
				href: '/portfolio/',
			},
			{
				title: 'Spatial product design',
				meta: 'Design · UX',
				body: 'Interfaces designed for depth, scale and physical context so interactions stay comfortable and useful.',
				image: '/spatial-computing/images/02-spatial-product-design-collaboration.webp',
				href: '/portfolio/',
			},
		],
	},
	applications: {
		eyebrow: 'Enterprise spatial computing solutions',
		title: 'What can you build with spatial computing?',
		lead: 'Choose a practical solution and evaluate it with the right success measures. Illustrative use cases below are not claimed client outcomes.',
		note: 'Start with a useful workflow, not a device.',
		cta: { href: '/contact/', label: 'Discuss an enterprise use case' },
		items: [
			{
				tag: '01 / Commerce',
				title: 'Interactive product visualization',
				body: 'Explore complex content in context instead of interpreting static images alone.',
				detail: 'Product configuration, virtual showrooms and contextual previews.',
				evaluate: 'Evaluate: product engagement and fit-related returns.',
				image: '/spatial-computing/images/03-interactive-product-visualization-augmented-reality.webp',
				imageAlt: 'Interactive product visualization in augmented reality',
			},
			{
				tag: '02 / Operations',
				title: 'Digital twins & simulations',
				body: 'Explore equipment, layouts or process behavior in an interactive 3D representation. Connect operational data when a live twin is needed.',
				detail: '',
				evaluate: 'Evaluate: review time and workflow understanding.',
				image: '/spatial-computing/images/04-digital-twins-and-industrial-simulations.webp',
				imageAlt: 'Digital twins and industrial simulations',
			},
			{
				tag: '03 / Learning',
				title: 'Immersive training & learning',
				body: 'Give learners repeatable practice with spatial scenarios, guided feedback and realistic task sequences appropriate to the training environment.',
				detail: 'Anatomy exploration, clinical education and non-clinical workflow training.',
				evaluate: 'Evaluate: completion and demonstrated skills.',
				image: '/spatial-computing/images/05-immersive-training-and-learning-medical-simulation.webp',
				imageAlt: 'Immersive training and medical simulation',
			},
			{
				tag: '04 / Collaboration',
				title: 'Spatial collaboration & visualization',
				body: 'Help teams review designs and complex information in context through shared viewpoints, annotations or guided remote workflows.',
				detail: 'Task guidance, remote collaboration and spatial data review.',
				evaluate: 'Evaluate: review efficiency and decision clarity.',
				image: '/spatial-computing/images/06-spatial-collaboration-and-visualization-studio.webp',
				imageAlt: 'Spatial collaboration and visualization studio',
			},
		],
	},
	industries: {
		eyebrow: 'Industries',
		title: 'Spatial computing for your industry',
		lead: 'We adapt the product to the audience, business process and physical setting.',
		items: [
			{
				id: 'commerce',
				title: 'Retail & e-commerce',
				icon: '/spatial-computing/icons/industries/ecommerce.svg',
				body: 'Virtual showrooms and contextual commerce help shoppers explore products with spatial clarity—supporting purchase decisions with contextual information.',
				emphasis: 'contextual commerce',
				points: [
					'Virtual showrooms',
					'Try-before-you-buy AR',
					'Size and fit experiences',
					'Product configurators',
					'In-store wayfinding',
					'Campaign activations',
					'Packaging storytelling',
					'Return-reduction demos',
				],
			},
			{
				id: 'operations',
				title: 'Manufacturing & logistics',
				icon: '/spatial-computing/icons/industries/logistics.svg',
				body: 'Operations teams use spatial computing for guided work, facility visualization and digital twin review—connecting immersive experiences to the decisions, workflows and systems that matter.',
				emphasis: 'guided work',
				points: [
					'Guided assembly workflows',
					'Facility walkthroughs',
					'Digital twin reviews',
					'Safety rehearsals',
					'Remote expert assist',
					'Equipment familiarization',
					'Layout planning',
					'Quality inspection aids',
				],
			},
			{
				id: 'learning',
				title: 'Healthcare & learning',
				icon: '/spatial-computing/icons/industries/healthcare.svg',
				body: 'Anatomy exploration, clinical education and non-clinical workflow training benefit from spatial models that make complex concepts easier to investigate.',
				emphasis: 'spatial models',
				points: [
					'Anatomy exploration',
					'Clinical education',
					'Procedure rehearsal',
					'Patient communication',
					'Skills assessment',
					'Museum & culture experiences',
					'Campus orientation',
					'Soft-skills scenarios',
				],
			},
			{
				id: 'collaboration',
				title: 'Architecture & collaboration',
				icon: '/spatial-computing/icons/industries/marketing.svg',
				body: 'Help teams review designs and complex information in context through shared viewpoints, annotations or guided remote workflows.',
				emphasis: 'shared viewpoints',
				points: [
					'Design review sessions',
					'Real estate walkthroughs',
					'Remote collaboration',
					'Spatial annotations',
					'Stakeholder demos',
					'Site visualization',
					'Option comparison',
					'Handoff presentations',
				],
			},
		],
	},
	deliver: {
		eyebrow: 'Delivery',
		title: 'A delivery model that fits your project',
		lead: 'We plan each phase around a concrete deliverable and validation decision.',
		items: [
			{
				title: 'Discovery & feasibility',
				body: 'Define business goals, users, constraints, target environments and intended outcomes.',
			},
			{
				title: 'Spatial UX & prototyping',
				body: 'Validate interaction, spatial layout and comfort assumptions in representative environments.',
			},
			{
				title: 'Engineering & integration',
				body: 'Build assets, scenes, application logic, perception features and system connections.',
			},
			{
				title: 'Validation & optimization',
				body: 'Test on target devices for accessibility, tracking, latency and performance.',
			},
			{
				title: 'Deployment & support',
				body: 'Package builds, document handoff and plan updates across platforms after launch.',
			},
		],
		cta: { href: '/contact/', label: 'Discuss your project' },
	},
	stack: {
		eyebrow: 'Platforms & technology',
		title: 'The right platform for the right experience',
		lead: 'Apple Vision Pro, compatible Meta Quest or Android XR devices, mobile AR and supported browser experiences are options. Choose the platform based on the task, target users, available sensors and distribution requirements.',
		features: [
			{
				title: 'Device-aware delivery',
				body: 'Design for actual sensors, input modes and comfort guidance on each target.',
				icon: '/spatial-computing/icons/services/05-spatial-application-development.svg',
			},
			{
				title: 'Real-time 3D rendering',
				body: 'Build experiences that fit your target hardware and business workflow.',
				icon: '/spatial-computing/icons/services/03-real-time-3d-rendering.svg',
			},
			{
				title: 'Quality & validation',
				body: 'Test tracking, latency, accessibility and performance before release.',
				icon: '/spatial-computing/icons/services/10-spatial-quality-assurance.svg',
			},
		],
		platformsTitle: 'Target platforms',
		platforms: [
			{ name: 'visionOS', body: 'Apple Vision Pro with SwiftUI, RealityKit and ARKit where native spatial apps fit.' },
			{ name: 'Meta Quest / OpenXR', body: 'Compatible headsets with Unity, Meta XR SDK and OpenXR workflows.' },
			{ name: 'Android XR', body: 'Galaxy XR and related devices with Jetpack XR, Unity or OpenXR as required.' },
			{ name: 'Mobile & WebAR', body: 'ARKit, ARCore, AR Foundation and supported browser experiences.' },
		],
		note: 'Platform selection must account for SDK support, distribution policies, privacy requirements and on-device testing.',
	},
	foundation: {
		eyebrow: 'Technical foundation',
		title: 'Tools behind practical spatial products',
		lead: 'Select frameworks, perception features and integrations according to the project—not one stack for every experience.',
		cards: [
			{
				title: 'Spatial interfaces',
				body: 'Layout, navigation and interaction patterns designed for depth, scale and physical context.',
				points: ['3D interaction design', 'Comfort & accessibility guidance'],
			},
			{
				title: 'Perception & capture',
				body: 'Tracking, anchors, world capture and optional object or scene understanding where models and data allow.',
				points: ['Spatial mapping & anchoring', 'World capture & rendering'],
			},
			{
				title: 'Systems & data',
				body: 'Edge/cloud architecture, secure exchange and enterprise integrations scoped during discovery.',
				points: ['Auth & data freshness', 'Offline behavior where needed'],
			},
		],
		stackEyebrow: 'Technical stack',
		stackTitle: 'Technologies we apply when they fit the build',
		stack: [
			{ name: 'SwiftUI · RealityKit · ARKit', icon: '/stack/vision-pro/realitykit.png' },
			{ name: 'Unity · Meta XR · OpenXR', icon: '/stack/galaxy-xr/unity.png' },
			{ name: 'Jetpack XR · Android XR', icon: '/stack/galaxy-xr/jetpack-xr.png' },
			{ name: 'ARKit · ARCore · AR Foundation', icon: '/stack/galaxy-xr/arcore.png' },
			{ name: 'Blender / 3D pipeline', icon: '/stack/galaxy-xr/blender.png' },
			{ name: 'Device testing & profiling', icon: '/stack/galaxy-xr/testing.png' },
		],
	},
	why: {
		eyebrow: 'Your development partner',
		title: 'Why Euphoria XR?',
		lead: 'Our work spans augmented reality, virtual reality and AI-related immersive experiences. We combine product thinking, real-time technology and deployment planning to help teams build practical experiences.',
		items: [
			{
				title: 'Start with a useful workflow, not a device',
				body: 'Define the audience, business process and physical setting before locking a headset or SDK.',
			},
			{
				title: 'Designed for people, not simply for headsets',
				body: 'Spatial interfaces should be understandable, comfortable and useful in real environments.',
			},
			{
				title: 'Reliable on target hardware',
				body: 'Build experiences that fit your devices, sensors and business workflow—with real-device validation.',
			},
			{
				title: 'Connected to decisions that matter',
				body: 'Link immersive experiences to the workflows, data and systems your teams already use.',
			},
		],
		cta: { href: '/contact/', label: 'Discuss your project' },
	},
	planning: {
		discovery: {
			title: 'Start with a focused technical discovery.',
			cta: { href: '/contact/', label: 'Discuss your project' },
		},
		eyebrow: 'Engagement',
		title: 'Choose the engagement that fits your objectives',
		lead: 'Cost and timelines depend on platforms, interaction scope, asset complexity, data integration and validation. A focused discovery phase helps clarify the estimate.',
		items: [
			{
				title: 'Discovery & prototype',
				body: 'Validate an idea, interaction or technical risk before full development.',
				tag: 'Defined discovery scope',
			},
			{
				title: 'End-to-end product delivery',
				body: 'Design, engineer, test and deploy a complete spatial experience.',
				tag: 'Milestone-based scope',
			},
			{
				title: 'Platform support & evolution',
				body: 'Add spatial features, migrate platforms or maintain an existing application.',
				tag: 'Ongoing engagement',
			},
		],
		cta: { href: '/contact/', label: 'Request a project estimate' },
	},
	midCta: {
		title: 'Make your spatial idea work in the real world',
		body: 'Tell us what you’re building. We’ll help you define the right starting point for your users, technology and business objectives.',
		cta: { href: '/contact/', label: 'Discuss your project' },
	},
	talk: {
		title: "Let's Build Your Spatial Experience",
		subBefore: 'Partner with EuphoriaXR',
		subAfter: ' on spatial computing development.',
	},
	faqLead:
		'Straight answers on platforms, headsets, AI, timelines and what you need to start a spatial computing project.',
} as const;

export function isSpatialComputingPage(slug: string) {
	return slug === spatialComputingServiceSlug;
}
