export const extendedRealityServiceSlug = 'services/extended-reality-development';

export const extendedRealityPage = {
	heroLines: ['Extended Reality (XR)', 'Development Company'] as const,
	summary:
		'Euphoria XR develops custom extended reality applications for enterprises and brands, combining AR, VR, MR and WebXR to support workforce training, product visualization and interactive experiences across multiple platforms.',
	heroImage: '/extended-reality/images/header.webp',
	heroCtas: [
		{ href: '/contact/', label: 'Discuss Your XR Project' },
		{ href: '/portfolio/', label: 'Explore Our Work' },
	] as const,
	credibility: {
		eyebrow: 'What is Extended Reality (XR)',
		headline: 'Bridging Physical Worlds With Digital Experiences',
		bodyHtml:
			'<a href="https://euphoriaxr.com/what-is-extended-reality-comprehensive-guide/">Extended reality (XR)</a> brings augmented, virtual, and mixed reality under one umbrella, enabling people to interact with digital objects and information within physical or fully computer-generated environments.',
		bodyExact:
			'As an extended reality development company, Euphoria XR builds custom immersive applications for workforce training, product visualization and spatial collaboration. We design each experience around the intended user interactions, specific business workflows and target hardware.',
		counters: [
			{ value: '10+', label: 'Years in AR, VR, MR and Spatial Computing' },
			{ value: '300+', label: 'Successful projects launched' },
			{ value: '50+', label: 'Headsets, platforms and devices supported' },
			{ value: '100%', label: 'Client satisfaction focus' },
		],
	},
	services: {
		title: 'Our Extended Reality Development Services',
		lead: 'We engineer immersive applications around your business requirements, target platforms and specific user interactions.',
		cta: { href: '/contact/', label: 'Talk to XR Experts' },
		items: [
			{
				title: 'Augmented Reality Development',
				body: 'We develop AR applications using image recognition, motion tracking and surface detection to place interactive 3D content in physical environments for product demonstrations, mobile commerce and guided operational workflows.',
			},
			{
				title: 'Virtual Reality Development',
				body: 'Our VR developers build interactive virtual environments with optimized 3D assets, realistic scenarios and intuitive controls for workforce training, simulations and immersive entertainment.',
			},
			{
				title: 'Mixed Reality Development',
				body: 'We engineer mixed reality applications with spatial anchors, environmental mapping and hand tracking for collaborative design, equipment inspection and guided procedures.',
			},
			{
				title: 'WebXR Development',
				body: 'We build browser-based AR and VR experiences using web technologies, enabling customers to access product demonstrations, virtual showrooms and interactive campaigns without dedicated applications.',
			},
			{
				title: 'Custom XR Application Development',
				body: 'We develop custom XR software with custom interaction systems, spatial interfaces, backend integrations, and rendering optimized for target hardware.',
			},
			{
				title: 'Enterprise XR Development',
				body: 'Our enterprise XR solutions incorporate secure user management, business system integrations, and deployment planning for workforce training, operational workflows, and distributed teams.',
			},
			{
				title: '3D Content & Immersive Experience Design',
				body: 'We produce detailed 3D assets, animations, and spatial interfaces optimized for visual fidelity, rendering performance, and intuitive immersive interactions.',
			},
			{
				title: 'AI-Powered XR Development',
				body: 'We integrate computer vision, conversational AI, and intelligent virtual characters into XR applications, creating responsive experiences that adapt to user interactions and contextual information.',
			},
		],
	},
	solutions: {
		eyebrow: 'Business Solutions',
		title: 'Enterprise XR Solutions for Real-World Applications',
		lead: 'Our enterprise XR solutions support critical business activities, from training employees on complex procedures to demonstrating products and collaborating across locations.',
		items: [
			{
				icon: 'training' as const,
				title: 'XR Training & Simulation',
				body: 'Train employees to operate complex machinery, respond to emergencies, and follow safety protocols through simulations.',
			},
			{
				icon: 'visualization' as const,
				title: 'XR Product Visualization',
				body: 'Let buyers examine full-scale 3D products, customize configurations and compare features before making purchase decisions.',
			},
			{
				icon: 'assistance' as const,
				title: 'XR Remote Assistance',
				body: 'Connect field technicians with remote specialists through live video, spatial annotations and guided troubleshooting instructions.',
			},
			{
				icon: 'showroom' as const,
				title: 'Virtual Showrooms & Tours',
				body: 'Showcase properties, product collections and exhibition spaces through interactive virtual tours accessible from any location.',
			},
			{
				icon: 'gaming' as const,
				title: 'XR Gaming & Entertainment',
				body: 'Engage audiences through spatial gameplay, interactive storytelling and multiplayer experiences built for immersive entertainment platforms.',
			},
			{
				icon: 'collaboration' as const,
				title: 'XR Collaboration Solutions',
				body: 'Bring distributed engineering teams into shared virtual environments to review 3D models and discuss modifications.',
			},
			{
				icon: 'brand' as const,
				title: 'Immersive Brand Experiences',
				body: 'Turn product launches, exhibitions and marketing campaigns into interactive experiences that encourage active audience participation.',
			},
			{
				icon: 'twins' as const,
				title: 'XR-Enabled Digital Twins',
				body: 'Give engineers spatial access to connected asset models and operational data for inspection and maintenance.',
			},
		],
	},
	comparison: {
		eyebrow: 'Technology Comparison',
		title: 'AR vs. VR vs. MR: Which XR Technology Is Right for Your Business?',
		lead: 'Compare XR technologies by their level of immersion, interaction methods, and hardware requirements to identify the best business fit.',
		headers: ['Feature', 'Augmented Reality', 'Virtual Reality', 'Mixed Reality'] as const,
		rows: [
			{
				feature: 'Environment',
				ar: 'Physical world with digital overlays',
				vr: 'Fully simulated environment',
				mr: 'Physical and digitally blended environment',
			},
			{
				feature: 'Interaction',
				ar: 'Digital information or objects overlaid on reality',
				vr: 'Immersive interaction with virtual objects',
				mr: 'Spatially anchored digital content and real-world interaction',
			},
			{
				feature: 'Typical devices',
				ar: 'Compatible phones, tablets and AR glasses',
				vr: 'VR headsets',
				mr: 'Compatible mixed reality headsets',
			},
			{
				feature: 'Business use',
				ar: 'Product visualization, guidance, campaigns',
				vr: 'Training, simulation, virtual tours',
				mr: 'Spatial design, guided workflows, collaboration',
			},
		],
	},
	midCta: {
		title: 'Build Your Next XR Application With Our Experts',
		body: 'Work with our XR developers to select the right platforms, define technical requirements, and plan your application for deployment.',
		href: '/contact/',
		label: 'Consult XR Experts',
	},
	industries: {
		eyebrow: 'Industries',
		title: 'Industry-Specific Extended Reality Solutions for Business Applications',
		lead: 'We develop industry-specific XR applications for clinical education, industrial operations, retail, and other sectors with distinct user needs and operating conditions.',
		items: [
			{ icon: 'healthcare' as const, title: 'XR Solutions for Healthcare', body: 'Surgical rehearsal, anatomical visualization, and clinical simulations.' },
			{ icon: 'manufacturing' as const, title: 'Industrial & Manufacturing XR Solutions', body: 'Assembly simulations, equipment inspection and safety training.' },
			{ icon: 'retail' as const, title: 'XR for Retail & E-commerce', body: 'Virtual try-ons, interactive product configurators and digital showrooms.' },
			{ icon: 'education' as const, title: 'XR for Education & Training', body: 'Virtual laboratories, interactive lessons and practical assessments.' },
			{ icon: 'realestate' as const, title: 'XR for Architecture & Real Estate', body: 'Property walkthroughs, BIM visualization and architectural reviews.' },
			{ icon: 'automotive' as const, title: 'Automotive XR Solutions', body: 'Virtual prototyping, vehicle configurators and technical service training.' },
			{ icon: 'gaming' as const, title: 'XR Gaming & Entertainment', body: 'Spatial gameplay, multiplayer environments and storytelling.' },
			{ icon: 'marketing' as const, title: 'XR for Marketing & Advertising', body: 'Branded AR filters, interactive packaging and experiential campaigns.' },
			{ icon: 'travel' as const, title: 'XR for Travel & Hospitality', body: 'Virtual hotel tours and immersive destination previews.' },
			{ icon: 'logistics' as const, title: 'XR for Logistics & Warehousing', body: 'Forklift simulations, warehouse navigation and order picking training.' },
			{ icon: 'engineering' as const, title: 'XR for Engineering & Construction', body: 'BIM coordination, construction safety simulations and collaborative design reviews.' },
			{ icon: 'enterprise' as const, title: 'Enterprise & Corporate XR Solutions', body: 'Employee onboarding, leadership simulations and sales enablement.' },
		],
	},
	process: {
		eyebrow: 'Development Process',
		title: 'Our Extended Reality Development Process',
		lead: 'Our XR development process connects specific business objectives with spatial design, software engineering, device testing and production deployment requirements.',
		steps: [
			{
				title: 'Discovery & XR Strategy',
				body: 'Identify business objectives, target users, hardware requirements, and feasibility criteria.',
				icon: '/stack/vision-pro/process/01-discovery.png',
			},
			{
				title: 'Concept & Experience Design',
				body: 'Design spatial interfaces, user journeys, interaction flows, and storyboards.',
				icon: '/stack/vision-pro/process/02-strategy.png',
			},
			{
				title: 'Prototyping & Validation',
				body: 'Build a functional prototype to assess spatial interactions, comfort, and overall usability.',
				icon: '/stack/vision-pro/process/03-spatial-ux.png',
			},
			{
				title: 'XR Application Development',
				body: 'Engineer application logic, optimize 3D assets, and integrate backend systems.',
				icon: '/stack/vision-pro/process/04-prototyping.png',
			},
			{
				title: 'Testing & Optimization',
				body: 'Validate frame rates, tracking accuracy, compatibility, and stability.',
				icon: '/stack/vision-pro/process/05-testing.png',
			},
			{
				title: 'Deployment & Launch',
				body: 'Package XR applications, prepare documentation, and configure device distribution channels.',
				icon: '/stack/vision-pro/process/06-deployment.png',
			},
			{
				title: 'Maintenance & Support',
				body: 'Maintain SDK compatibility, resolve technical issues, and update content within agreed terms.',
				icon: '/stack/vision-pro/process/07-maintenance.png',
			},
		],
		cta: { href: '/contact/', label: 'Start Your XR Development Project' },
	},
	stack: {
		eyebrow: 'Technology Stack',
		title: 'Technologies Behind Our Extended Reality Applications',
		lead: 'We choose XR technologies around rendering performance, interaction, and deployment requirements.',
		groups: [
			{
				name: 'Development engines',
				body: 'Unity · Unreal Engine',
				icons: ['/stack/galaxy-xr/unity.png', '/stack/galaxy-xr/unreal.png'],
			},
			{
				name: 'XR standards & frameworks',
				body: 'OpenXR · WebXR · ARKit · ARCore',
				icons: [
					'/stack/galaxy-xr/openxr.png',
					'/stack/galaxy-xr/webxr.png',
					'/stack/vision-pro/arkit.png',
					'/stack/galaxy-xr/arcore.png',
				],
			},
			{
				name: '3D & web technologies',
				body: '3ds Max · Three.js',
				icons: ['/stack/galaxy-xr/blender.png', '/stack/galaxy-xr/webxr.png'],
			},
			{
				name: 'Device ecosystems',
				body: 'Meta Quest · HTC VIVE · Pico',
				icons: ['/stack/galaxy-xr/meta-xr.png', '/stack/galaxy-xr/openxr.png'],
			},
		],
	},
	work: {
		eyebrow: 'Portfolio',
		title: 'Explore Our Extended Reality Development Projects',
		lead: 'Learn how our XR projects support medical education, road safety awareness, and interactive brand activations.',
		cta: { href: '/portfolio/', label: 'Explore Our Work' },
		items: [
			{
				title: 'Inner Voyage VR Heart Simulation',
				meta: 'Healthcare XR',
				body: 'Interactive cardiac simulations illustrating heart anatomy and physiology.',
				image: 'lab' as const,
				href: '/portfolio/',
			},
			{
				title: 'VR 360 Interactive Safety Training',
				meta: 'Public Safety XR',
				body: 'Immersive driving scenarios teaching motorists to recognize motorcycle hazards.',
				image: 'vr' as const,
				href: '/portfolio/',
			},
			{
				title: 'Total PARCO VR Experience',
				meta: 'Brand Experience',
				body: 'Gamified VR product launch featuring Quartz Robo, timed challenges and branded environments.',
				image: 'ridge' as const,
				href: '/portfolio/',
			},
		],
	},
	why: {
		eyebrow: 'Why Euphoria XR',
		title: 'Why Choose Euphoria XR as Your XR Development Partner?',
		lead: 'Our XR developers combine spatial design expertise, software engineering and device-specific testing.',
		items: [
			{
				label: '01 / Design',
				title: 'Spatial Experience Design',
				body: 'We design spatial interfaces around user tasks, accessibility, comfort, and the demands of real environments.',
			},
			{
				label: '02 / Technology',
				title: 'Cross-Platform XR Engineering',
				body: 'We engineer XR applications around device capabilities, rendering performance and compatibility with existing enterprise systems.',
			},
			{
				label: '03 / Delivery',
				title: 'End-to-End XR Development',
				body: 'We validate tracking accuracy, rendering performance and interaction reliability from initial prototypes through production deployment.',
			},
			{
				label: '04 / Partnership',
				title: 'Collaborative Technical Partnership',
				body: 'We involve your stakeholders in technical decisions, progress reviews and release planning throughout the project.',
			},
		],
	},
	engagement: {
		eyebrow: 'Project Engagement',
		title: 'Hire Extended Reality Developers for Your Next Project',
		lead: 'Hire XR developers through engagement models aligned with your project scope, delivery milestones and internal resources.',
		items: [
			{
				label: 'Ongoing',
				title: 'Dedicated XR Team',
				body: 'Extend your engineering team.',
			},
			{
				label: 'Scoped',
				title: 'Project-Based Development',
				body: 'Commission a complete XR application.',
			},
			{
				label: 'Targeted',
				title: 'Flexible Technical Support',
				body: 'Access specialized XR expertise.',
			},
		],
		cta: { href: '/contact/', label: 'Hire Our XR Developers' },
	},
	related: {
		title: 'Explore Our Specialized Development Services',
		items: [
			{
				href: '/services/digital-twin-development/',
				label: 'Digital Twin Development',
				body: 'Connected asset models for equipment monitoring and operational simulation.',
				image: '/extended-reality/images/related-digital-twin.webp',
			},
			{
				href: '/services/apple-vision-pro-development/',
				label: 'Apple Vision Pro Development',
				body: 'Native visionOS applications for immersive enterprise workflows.',
				image: '/extended-reality/images/related-apple-vision-pro.webp',
			},
			{
				href: '/services/ai-development-company/',
				label: 'AI Development',
				body: 'Custom AI applications for computer vision and intelligent automation.',
				image: '/extended-reality/images/related-ai-development.webp',
			},
			{
				href: '/services/meta-quest-development/',
				label: 'Meta Quest Development',
				body: 'Custom Meta Quest apps for training, simulation, and collaboration.',
				image: '/extended-reality/images/related-meta-quest.webp',
			},
		],
	},
	faqs: {
		eyebrow: 'Answers',
		title: 'Frequently Asked Questions',
		lead: 'Practical answers for businesses evaluating extended reality development.',
		items: [
			{
				question: 'How much does custom XR development cost?',
				answer:
					'XR development costs depend on application complexity, 3D asset requirements, supported devices, software integrations, and testing. We provide project-specific estimates after reviewing your business and technical requirements.',
			},
			{
				question: 'How long does it take to develop an XR application?',
				answer:
					'Development timelines vary according to application functionality, interaction complexity, asset production, and platform requirements. We establish delivery milestones and estimated timelines during the technical discovery phase.',
			},
			{
				question: 'What extended reality development services does Euphoria XR offer?',
				answer:
					'We provide AR, VR, MR, and WebXR development, spatial experience design, 3D modeling, custom software engineering, enterprise integrations, and AI-powered immersive application development.',
			},
			{
				question: 'Can you develop cross-platform XR applications?',
				answer:
					'Yes. We develop cross-platform XR applications using shared software architecture and optimized 3D assets while accommodating device-specific interaction methods, rendering requirements, and hardware capabilities.',
			},
			{
				question: 'Which XR headsets and platforms do you develop for?',
				answer:
					'Our XR development capabilities cover Apple Vision Pro, Meta Quest, Samsung Galaxy XR, HTC VIVE, Pico, compatible mobile devices, and browsers. Platform selection depends on project requirements.',
			},
			{
				question: 'Can I hire dedicated XR developers from Euphoria XR?',
				answer:
					'Yes. We offer dedicated XR development teams, project-based engagements and specialized technical support based on your development requirements and internal resources.',
			},
			{
				question: 'Can XR applications integrate with existing enterprise systems?',
				answer:
					'Yes. We design integrations with learning management systems, enterprise databases, content management platforms and business applications using compatible APIs and secure data exchange mechanisms.',
			},
			{
				question: 'Can Euphoria XR develop AI-powered XR applications?',
				answer:
					'Yes. Our XR development approach supports conversational AI, computer vision, intelligent virtual characters and adaptive interactions based on application requirements, available data and performance constraints.',
			},
			{
				question: 'How do you select the right XR technology for my business?',
				answer:
					'We assess your business objectives, target audience, interaction requirements, operating environment and budget to recommend suitable XR technologies, hardware and development frameworks.',
			},
			{
				question: 'Do you provide XR application maintenance and post-launch support?',
				answer:
					'Our post-launch support can include SDK updates, bug fixes, device compatibility testing, performance optimization and application enhancements under agreed maintenance terms.',
			},
		],
	},
	talk: {
		title: "Let's Build Your Next Extended Reality Experience",
		sub: 'Tell us what you want to create. From early-stage ideas to established enterprise projects, we can explore the right immersive experience, platforms and development scope for your business.',
		note: 'DISCOVERY · DESIGN · DEVELOPMENT',
	},
};

export function isExtendedRealityPage(slug: string) {
	return Boolean(extendedRealityServiceSlug) && slug === extendedRealityServiceSlug;
}
