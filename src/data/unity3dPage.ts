export const unity3dServiceSlug = 'services/unity-3d-development';

export const unity3dPage = {
	heroEyebrow: 'Technology / Real-Time 3D',
	heroLines: ['Unity 3D Development', 'Company Services'] as const,
	summary:
		'From enterprise simulations and immersive XR to games and digital twins, Euphoria XR helps businesses turn complex ideas into usable real-time experiences.',
	heroCtas: [
		{ href: '/contact/', label: 'Discuss your Unity project' },
		{ href: '/portfolio/', label: 'Explore our work' },
	] as const,
	intro: {
		eyebrow: '01 / Introduction',
		title: 'Real-time 3D, built around your business.',
		body: 'Unity is a real-time 3D development platform with a scene editor, C# scripting, physics, animation and multi-platform deployment. Teams use it for interactive products, training systems, games and immersive experiences.',
		bodyExact:
			'Our Unity 3D development services start with the audience, workflow and target devices. We plan architecture, content and delivery together so the product is practical to build, test and maintain.',
		pillars: [
			{
				label: '01 / Business-first',
				body: 'Define the workflow and success criteria before building.',
			},
			{
				label: '02 / Platform-aware',
				body: 'Design for actual hardware and user interactions.',
			},
			{
				label: '03 / End-to-end',
				body: 'Plan design, development, testing and release together.',
			},
		],
	},
	credibility: {
		eyebrow: 'By the numbers',
		counters: [
			{ value: '10+', label: 'Years in real-time 3D and immersive delivery' },
			{ value: '300+', label: 'Successful projects launched' },
			{ value: '50+', label: 'Platforms and devices supported' },
			{ value: '100%', label: 'Client satisfaction focus' },
		],
	},
	services: {
		eyebrow: '02 / Services',
		title: 'Unity 3D Development Services',
		lead: 'Choose a complete project delivery engagement or a defined engineering scope. Each service is shaped by the user, platform and technical requirements.',
		items: [
			{
				title: 'Custom Unity Application Development',
				body: 'Build interactive 2D and 3D applications with C#, custom interfaces, reusable components and integrations shaped around your product requirements. Our Unity app development work covers desktop, mobile, web and headset targets.',
				icon: '/unity-3d/icons/custom-unity-development.png',
				iconAlt: 'Custom Unity application development code icon',
			},
			{
				title: 'AR, VR & Mixed Reality Development',
				body: 'Create immersive experiences for supported headsets and mobile devices, with intuitive interactions, spatial design and device-specific testing. Unity XR development covers training, visualization and spatial workflows.',
				icon: '/unity-3d/icons/ar-vr-mixed-reality.png',
				iconAlt: 'AR VR and mixed reality development headset icon',
			},
			{
				title: 'Unity Digital Twin Development',
				body: 'Connect 3D models to operational data for monitoring, walkthroughs and scenario review. Unity digital twin development focuses on clarity, performance and the decisions the twin must support.',
				icon: '/unity-3d/icons/digital-twin-development.png',
				iconAlt: 'Unity digital twin development 3D cube icon',
			},
			{
				title: 'Training and Simulation Development',
				body: 'Model procedures, environments and equipment behavior for training and operational rehearsal. Unity simulation development helps teams practice decisions without disrupting live systems.',
				icon: '/unity-3d/icons/training-and-simulation.png',
				iconAlt: 'Unity training and simulation development layered model icon',
			},
			{
				title: 'Unity Game Development',
				body: 'Design and ship interactive entertainment across mobile, PC, console and XR targets with gameplay systems, UI, content pipelines and platform stores in mind.',
				icon: '/unity-3d/icons/unity-game-development.png',
				iconAlt: 'Unity game development controller icon',
			},
			{
				title: '3D Visualization and Product Configurators',
				body: 'Present products, spaces and options in interactive 3D so buyers and stakeholders can explore configurations before they commit.',
				icon: '/unity-3d/icons/3d-visualization.png',
				iconAlt: '3D visualization and product configurator palette icon',
			},
			{
				title: 'Enterprise Integration and Multiplayer',
				body: 'Connect Unity experiences to APIs, identity and shared sessions for collaborative reviews, training rooms and multi-user products.',
				icon: '/unity-3d/icons/enterprise-integration.png',
				iconAlt: 'Unity enterprise integration and multiplayer network icon',
			},
			{
				title: 'Porting, Migration and Optimization',
				body: 'Improve performance, migrate projects across Unity versions and adapt existing content for new devices without rewriting the whole product.',
				icon: '/unity-3d/icons/migration-optimization.png',
				iconAlt: 'Unity migration and application optimization arrows icon',
			},
			{
				title: 'Quality Assurance and Deployment',
				body: 'Test on target devices for stability, usability and performance, then package builds for store or enterprise distribution.',
				icon: '/unity-3d/icons/quality-assurance.png',
				iconAlt: 'Unity quality assurance and deployment shield icon',
			},
			{
				title: 'Unity Consulting and Ongoing Support',
				body: 'Keep builds current with SDK updates, device testing, content changes and release support after launch. Teams also hire Unity developers for scoped delivery.',
				icon: '/unity-3d/icons/consulting-and-support.png',
				iconAlt: 'Unity consulting and ongoing technical support headset icon',
			},
		],
	},
	work: {
		eyebrow: 'Selected Work',
		title: 'Unity projects that show real-time 3D in action',
		lead: 'Published immersive and interactive work that demonstrates Unity-related capabilities across training, visualization and experience design.',
		items: [
			{
				title: 'Inner Voyage VR Heart Simulation',
				meta: 'Healthcare · Simulation',
				body: 'Medical learning through immersive 3D visualization and interactive scenarios.',
				image: 'lab' as const,
				href: '/portfolio/',
			},
			{
				title: 'VR 360 Interactive Safety Training',
				meta: 'Enterprise · Training',
				body: 'Workplace safety training built around scenario practice and clear user interactions.',
				image: 'vr' as const,
				href: '/portfolio/',
			},
			{
				title: 'KSU Stanford VR Learning',
				meta: 'Education · Learning',
				body: 'Immersive learning with spatial environments designed for accessible instruction.',
				image: 'ridge' as const,
				href: '/portfolio/',
			},
		],
	},
	applications: {
		eyebrow: '03 / Real World Applications',
		title: 'Unity for real-world applications',
		lead: 'Apply real-time 3D where it improves learning, sales, operations or product understanding.',
		items: [
			{
				title: 'Enterprise training & simulation',
				body: 'Build repeatable Unity simulation scenarios that help teams rehearse procedures, equipment use and decision-making without disrupting live operations.',
				points: [
					'Scenario-based learning paths',
					'Device-ready performance budgets',
					'Clear success measures for trainers',
				],
				image: 'vr' as const,
				imageAlt: 'Immersive Unity training and simulation environment',
			},
			{
				title: 'Interactive product experiences',
				body: 'Ship configurators, demos and spatial product views so buyers and stakeholders can explore options, scale and features before they commit.',
				points: [
					'Real-time 3D product visualization',
					'Guided interaction flows',
					'Web, desktop or headset delivery',
				],
				image: 'lab' as const,
				imageAlt: 'Interactive Unity product visualization on studio screens',
			},
			{
				title: 'Industrial visualization & digital twins',
				body: 'Connect facility, equipment and process views to the information operators need—supporting walkthroughs, reviews and Unity digital twin development when data is available.',
				points: [
					'Navigable asset and site views',
					'Integration-ready architecture',
					'Validation before operational reliance',
				],
				image: 'city' as const,
				imageAlt: 'Industrial Unity visualization and digital twin interface',
			},
		],
	},
	industries: {
		eyebrow: '04 / Industries',
		title: 'Industries using Unity 3D',
		lead: 'Unity becomes valuable when interactive systems must visualize assets, simulate environments and scale across devices.',
		items: [
			{
				id: 'marketing',
				title: 'Marketing and Advertising',
				icon: '/unity-3d/icons/industries/marketing.svg',
				body: 'Interactive campaigns, product stories and branded environments help teams personalize experiences, explain complex offers and keep audiences engaged across channels—areas where Unity in marketing can help.',
				emphasis: 'Unity in marketing',
				points: [
					'Campaign personalization',
					'Audience segmentation',
					'Ad experience prototypes',
					'Content workflow automation',
					'Lead engagement journeys',
					'Customer journey mapping',
					'Brand sentiment storytelling',
					'Conversion optimization',
				],
			},
			{
				id: 'ecommerce',
				title: 'E-commerce and Retail',
				icon: '/unity-3d/icons/industries/ecommerce.svg',
				body: 'From demand-ready product views to personalization, Unity in retail solutions streamline shopping, enhance customer support, refine presentation strategies and optimize inventory storytelling for fast-paced e-commerce brands—operating at scale.',
				emphasis: 'Unity in retail',
				points: [
					'Product recommendations',
					'Demand forecasting views',
					'Dynamic product pricing displays',
					'Inventory visualization',
					'Customer support demos',
					'Cart recovery experiences',
					'Review storytelling',
					'Fraud-aware checkout flows',
				],
			},
			{
				id: 'healthcare',
				title: 'Healthcare and Wellness',
				icon: '/unity-3d/icons/industries/healthcare.svg',
				body: 'Every day in healthcare settings, from clinical to wellness, Unity in healthcare empowers teams with smarter training, patient education, procedure rehearsal, risk awareness and operational clarity—safely.',
				emphasis: 'Unity in healthcare',
				points: [
					'Appointment walkthroughs',
					'Patient education insights',
					'Clinical document visualization',
					'Risk prediction scenarios',
					'Virtual health assistants',
					'Claims process training',
					'Wellness personalization',
					'Operational reporting views',
				],
			},
			{
				id: 'logistics',
				title: 'Logistics and Supply Chain',
				icon: '/unity-3d/icons/industries/logistics.svg',
				body: 'Unity in supply chain and logistics can enhance planning by visualizing demand, monitoring shipments, optimizing routes, minimizing delays and supporting better inventory management with real-time visibility.',
				emphasis: 'Unity in supply chain',
				points: [
					'Route optimization',
					'Shipment tracking',
					'Demand forecasting',
					'Inventory planning',
					'Document automation views',
					'Freight cost analysis',
					'Delay prediction',
					'Supplier monitoring',
				],
			},
			{
				id: 'fintech',
				title: 'Fintech',
				icon: '/unity-3d/icons/industries/fintech.svg',
				body: 'Unity in fintech helps teams explain products, simulate customer journeys and train staff on secure workflows—supporting clearer onboarding, compliance education and decision-ready product demos.',
				emphasis: 'Unity in fintech',
				points: [
					'Product explainers',
					'Onboarding simulations',
					'Compliance training',
					'Branch experience demos',
					'Risk scenario practice',
					'Customer journey mapping',
					'Secure workflow rehearsal',
					'Investor pitch visuals',
				],
			},
			{
				id: 'automotive',
				title: 'Automotive',
				icon: '/unity-3d/icons/industries/automotive.svg',
				body: 'Unity in automotive supports design reviews, configurators, system familiarization and dealer-ready experiences so teams and customers can explore vehicles and features before production or purchase.',
				emphasis: 'Unity in automotive',
				points: [
					'Design review sessions',
					'Vehicle configurators',
					'System familiarization',
					'Dealer floor demos',
					'Service training',
					'Safety scenario practice',
					'Showroom experiences',
					'Parts visualization',
				],
			},
		],
	},
	deliver: {
		eyebrow: '08 / DELIVERY',
		title: 'From discovery to deployment',
		lead: 'A practical delivery process reduces uncertainty before committing to full production.',
		items: [
			{
				title: 'Discovery & feasibility',
				body: 'Define business goals, users, constraints and intended outcomes.',
			},
			{
				title: 'Scope & architecture',
				body: 'Select target platforms, integration plan and delivery milestones.',
			},
			{
				title: 'UX & prototype',
				body: 'Validate interaction, interface and performance assumptions.',
			},
			{
				title: '3D production & development',
				body: 'Build assets, scenes, application logic and integrations.',
			},
			{
				title: 'QA & optimization',
				body: 'Test representative hardware, accessibility, stability and frame performance.',
			},
			{
				title: 'Launch & handoff',
				body: 'Prepare builds, documentation and agreed source deliverables.',
			},
		],
		cta: { href: '/contact/', label: 'Discuss your Unity project' },
	},
	stack: {
		eyebrow: '06 / PLATFORM & ENGINE',
		title: 'Why build with Unity?',
		lead: 'Unity brings scene composition, scripting, rendering, physics, animation and multi-platform build tools into a single development environment.',
		features: [
			{
				title: 'Real-time interaction',
				body: 'Build scenes that respond to user input, animation and simulation state.',
				icon: '/unity-3d/icons/engine/realtime.svg',
			},
			{
				title: 'Flexible engineering',
				body: 'Use C# components, reusable assets and suitable SDKs for specific workflows.',
				icon: '/unity-3d/icons/engine/engineering.svg',
			},
			{
				title: 'Cross-platform options',
				body: 'Share appropriate project logic while adapting interfaces and performance for each device.',
				icon: '/unity-3d/icons/engine/cross-platform.svg',
			},
		],
		platformsTitle: 'Target platforms',
		platforms: [
			{ name: 'Desktop', body: 'Windows and macOS, subject to build requirements.' },
			{ name: 'Mobile', body: 'iOS and Android with touch, sensor and device constraints.' },
			{ name: 'XR', body: 'Meta Quest, supported OpenXR devices and platform-specific SDKs.' },
			{ name: 'Web', body: 'Browser builds where graphics, memory and package compatibility allow.' },
		],
		note: 'Platform selection must account for Unity version, licensing, supported SDKs and distribution policies.',
	},
	foundation: {
		eyebrow: '07 / TECHNICAL FOUNDATION',
		title: 'The tools behind your Unity project',
		lead: 'Select the rendering pipeline, runtime packages and integrations according to the project, rather than applying one stack to every product.',
		cards: [
			{
				title: 'Core tools & frameworks',
				body: 'Rendering pipeline selection based on visual fidelity and device budget.',
				points: ['C# / scene components', 'URP / HDRP / physics'],
			},
			{
				title: 'Application logic',
				body: 'Scene authoring, reusable components and gameplay or application logic.',
				points: [],
			},
			{
				title: 'Production tooling',
				body: 'Performance diagnosis, asset delivery and maintainable collaboration.',
				points: [],
			},
		],
		stackEyebrow: '08 / Technical stack',
		stackTitle: 'Technologies we apply when they fit the build',
		stack: [
			{ name: 'Unity Editor + C#', icon: '/stack/galaxy-xr/unity.png' },
			{ name: 'URP / HDRP', icon: '/stack/galaxy-xr/unity.png' },
			{ name: 'OpenXR / XR Interaction Toolkit', icon: '/stack/galaxy-xr/openxr.png' },
			{ name: 'AR Foundation', icon: '/stack/galaxy-xr/arcore.png' },
			{ name: 'Blender / 3D asset pipeline', icon: '/stack/galaxy-xr/blender.png' },
			{ name: 'Profiler / Addressables / version control', icon: '/stack/galaxy-xr/testing.png' },
		],
	},
	why: {
		eyebrow: '10 / YOUR DEVELOPMENT PARTNER',
		title: 'Why Euphoria XR?',
		lead: 'A development partner should connect technical feasibility to real user needs, not simply deliver a visually impressive demo.',
		items: [
			{
				title: 'Relevant immersive work',
				body: 'Explore our published case studies for examples of interactive medical and educational experiences.',
			},
			{
				title: 'Business-led planning',
				body: 'Define the workflow, success criteria and platform requirements before production.',
			},
			{
				title: 'Design and engineering together',
				body: 'Align interface, 3D content, interaction and application architecture.',
			},
			{
				title: 'Quality and lifecycle thinking',
				body: 'Plan real-device evaluation, maintainability, distribution and post-launch support.',
			},
		],
		cta: { href: '/contact/', label: 'Discuss your Unity project' },
	},
	planning: {
		discovery: {
			title: 'Start with a focused technical discovery.',
			cta: { href: '/contact/', label: 'Discuss your project' },
		},
		eyebrow: '09 / PROJECT PLANNING',
		title: 'Unity development cost & engagement options',
		lead: 'Pricing depends on scope, asset complexity, integrations, target devices, security and testing. We recommend defining deliverables before requesting a reliable estimate.',
		items: [
			{
				title: 'Prototype / discovery',
				body: 'Validate an idea, interaction or technical risk before full development.',
				tag: 'Defined discovery scope',
			},
			{
				title: 'End-to-end project',
				body: 'Design, build, test and launch a product with an agreed delivery plan.',
				tag: 'Milestone-based scope',
			},
			{
				title: 'Dedicated Unity support',
				body: 'Extend an existing product or team with ongoing engineering and maintenance.',
				tag: 'Ongoing engagement',
			},
		],
		cta: { href: '/contact/', label: 'Request a tailored estimate' },
	},
	midCta: {
		title: 'Make your Unity 3D project real',
		body: 'Tell us the audience, platforms and outcome. We will help shape a practical first release.',
		cta: { href: '/contact/', label: 'Discuss your Unity project' },
	},
	talk: {
		title: "Let's Build Your Unity 3D Experience",
		subBefore: 'Partner with EuphoriaXR',
		subAfter: ' on Unity 3D development.',
	},
} as const;

export function isUnity3dPage(slug: string) {
	return slug === unity3dServiceSlug;
}
