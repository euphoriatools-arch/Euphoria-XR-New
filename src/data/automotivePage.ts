export const automotiveSlug = 'industries/automotive';

export function isAutomotivePage(slug: string) {
	return slug === automotiveSlug;
}

const asset = {
	icon: (name: string) => `/automotive/icons/${name}.svg`,
	image: (name: string) => `/automotive/images/${name}.webp`,
};

export const automotivePage = {
	heroTitle: 'AR VR Solutions for the Automotive Industry',
	summary:
		'Showcase vehicles before they reach the showroom. Help customers explore, configure and understand their next car. Train automotive teams in realistic virtual environments. EuphoriaXR builds custom AR, VR and 3D experiences for automotive brands, dealerships and mobility businesses.',
	heroCta: { href: '/contact/', label: 'Discuss your automotive project' },
	heroImage: asset.image('immersive-automotive-marketing-auto-show'),
	capabilityStrip: {
		heading: 'Immersive technology, built for automotive.',
		body: 'Explore our published development capabilities.',
		items: [
			{
				title: 'Augmented reality',
				icon: asset.icon('automotive-vehicle'),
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
				title: 'Digital showrooms',
				icon: asset.icon('digital-showroom-display'),
			},
		],
	},
	why: {
		eyebrow: 'The industry',
		title: 'Custom Automotive AR, VR & XR Development',
		titleLine1: 'Custom Automotive AR, VR & XR',
		titleLine2: 'Development',
		paragraphs: [
			'EuphoriaXR develops custom augmented reality (AR), virtual reality (VR) and extended reality (XR) applications for automotive companies. Our solutions include interactive 3D vehicle configurators, virtual car showrooms, immersive test drives, automotive training simulations, AR service guides and branded experiences.',
			'We work with automotive manufacturers, dealerships, suppliers and creative agencies to translate vehicle assets and business requirements into usable digital experiences. Our team combines experience design, 3D production, software development and device testing, with deployment and integration scoped to your sales, training or engineering workflow.',
		],
		image: asset.image('custom-automotive-xr-development-showroom'),
		imageAlt: 'Automotive team reviewing a custom XR vehicle configurator in a digital showroom',
	},
	challenges: {
		eyebrow: 'Industry challenges',
		title: 'Automotive Industry Challenges We Help Solve',
		lead: 'Start with the business objective, not the device. We design immersive automotive technology around the people who will use it and the decisions they need to make.',
		items: [
			{
				title: 'Limited vehicle availability',
				body: 'Let buyers explore model variants and configurations even when a physical demonstration vehicle is not available at the dealership.',
				icon: asset.icon('vehicle-visibility'),
			},
			{
				title: 'Complex vehicle features',
				body: 'Explain safety features, drivetrains and equipment options through interactive components and guided demonstrations rather than static specification sheets.',
				icon: asset.icon('3d-vehicle-model'),
			},
			{
				title: 'Remote customer engagement',
				body: 'Give prospective buyers an interactive digital experience before visiting a showroom, with clear pathways to book a test drive or submit an enquiry.',
				icon: asset.icon('remote-access'),
			},
			{
				title: 'Inconsistent technician training',
				body: 'Create repeatable practice scenarios for service and technical teams when equipment availability or training capacity is limited.',
				icon: asset.icon('vehicle-maintenance'),
			},
			{
				title: 'Safety training constraints',
				body: 'Rehearse approved procedures and driving scenarios in a controlled virtual environment before supervised practical training.',
				icon: asset.icon('driver-safety'),
			},
			{
				title: 'Brand differentiation',
				body: 'Help automotive brands tell a distinct product story at dealerships, auto shows and digital touchpoints with meaningful, branded interactions.',
				icon: asset.icon('brand-activation'),
			},
		],
	},
	solutions: {
		eyebrow: 'Our solutions',
		title: 'AR & VR Development Solutions for Automotive Businesses',
		lead: 'Commission a standalone automotive XR application or a connected set of experiences across sales, marketing, technical training and vehicle development.',
		items: [
			{
				title: 'Augmented reality vehicle visualization',
				body: 'We develop custom AR vehicle visualization experiences that let customers explore a supported life-size vehicle model, compare exterior features and discover interactive hotspots. Reveal selected components, demonstrate accessories or present a vehicle that is not yet on the showroom floor. Mobile AR and compatible browser-based experiences can be designed for dealer websites, showrooms and campaigns, with device support and accurate model scale tested for the project.',
				image: asset.image('augmented-reality-vehicle-visualization'),
			},
			{
				title: 'Interactive 3D car configurator development',
				body: 'Give shoppers the ability to build their preferred car through real-time 3D customization. Our automotive configurator development can include model trims, body colors, wheel designs, upholstery, accessories and approved option combinations. We structure vehicle assets around your product catalog, optimize model performance and scope pricing, inventory or enquiry integrations where your systems provide the required data.',
				image: asset.image('interactive-3d-car-configurator'),
			},
			{
				title: 'Virtual car showrooms and dealership experiences',
				body: 'We build virtual showrooms that let prospective buyers explore vehicle exteriors, inspect interiors, switch between models and learn about features remotely. Create an interactive web showroom, a guided dealership kiosk or a headset-based experience for premium vehicle presentations, with optional booking or lead-capture integration and a clear handoff to dealership staff.',
				image: asset.image('virtual-car-showroom-dealership'),
			},
			{
				title: 'VR test drives and driving simulators',
				body: 'Create an immersive virtual test drive that lets customers explore a vehicle experience through a scripted route, interactive cockpit or guided demonstration. We also develop driving simulator scenarios for fleet training and driver familiarization. Simulated experiences complement rather than replace real-world driving assessments.',
				image: asset.image('vr-automotive-test-drive-simulator'),
			},
			{
				title: 'Automotive VR training and workforce development',
				body: 'Train automotive technicians, service advisors and dealership employees with interactive VR simulations built around approved workflows. We can recreate vehicle inspection, component identification, tool-use practice and customer-facing product demonstrations. Subject-matter experts validate the training content; virtual practice supports, rather than substitutes for, required practical certification or supervised instruction.',
				image: asset.image('automotive-technician-vr-training'),
			},
			{
				title: 'AR vehicle maintenance and repair assistance',
				body: 'Develop augmented reality work instructions that place relevant maintenance information alongside the physical vehicle or component. We can design interactive service guides, step-by-step visual prompts, component identification and procedure checklists for tablets or supported smart glasses. AR is a guide for authorized technicians, not an autonomous diagnostic or repair system.',
				image: asset.image('ar-vehicle-maintenance-repair-guidance'),
			},
			{
				title: 'Electric vehicle and powertrain visualization',
				body: 'Make electric vehicle technology easier to communicate. We build interactive 3D and XR experiences that visualize battery architecture, charging interfaces, motor and drivetrain components, and selected vehicle systems. Sales teams can use guided EV product explainers, while training teams can commission separate modules aligned with manufacturer-approved procedures.',
				image: asset.image('electric-vehicle-battery-powertrain-visualization'),
			},
			{
				title: 'Automotive digital twins and virtual prototyping',
				body: 'Bring vehicle design assets into interactive 3D environments for collaborative reviews, packaging studies, feature presentations and virtual prototypes. We can scope CAD asset conversion, material visualization, measurements and shared review workflows. When an application needs a true digital twin, the scope must also define the physical asset or system, the data source, update frequency and validation needs.',
				image: asset.image('automotive-digital-twin-virtual-prototype'),
			},
			{
				title: 'Immersive automotive marketing and brand activations',
				body: 'We develop automotive AR marketing campaigns, interactive vehicle launches, WebAR product experiences and immersive auto show installations that help audiences discover a brand or model. Plan for event throughput, device compatibility, branded content, QR-based access and opt-in lead or engagement tracking, with delivery responsibilities agreed with the production team.',
				image: asset.image('immersive-automotive-marketing-auto-show'),
			},
		],
	},
	tech: {
		eyebrow: 'Technology and platforms',
		title: 'Automotive XR Technologies & Supported Platforms',
		lead: 'Platform selection depends on vehicle asset complexity, interaction type, hardware, user context and integration requirements.',
		items: [
			{
				icon: asset.icon('3d-vehicle-model'),
				title: 'Real-time 3D and rendering',
				body: 'Unity, Unreal Engine, optimized vehicle geometry, materials and animation.',
			},
			{
				icon: asset.icon('spatial-computing'),
				title: 'AR and spatial computing',
				body: 'ARKit, ARCore and supported mobile or spatial devices.',
			},
			{
				icon: asset.icon('digital-showroom-display'),
				title: 'Web-based 3D and XR',
				body: 'WebGL, Three.js, WebXR and compatible mobile browsers.',
			},
			{
				icon: asset.icon('virtual-reality-headset'),
				title: 'VR headsets and simulators',
				body: 'Meta Quest, supported OpenXR devices and selected driving controls.',
			},
		],
	},
	midCta: {
		heading: 'Planning an Automotive AR or VR Project?',
		body: 'Share your target audience, vehicle models, platform and business objective. We will assess the experience, available assets, technical requirements and scope.',
		href: '/contact/',
		label: 'Discuss your automotive project',
		image: asset.image('custom-automotive-xr-development-showroom'),
		imageAlt: 'Custom automotive XR showroom experience with interactive vehicle display',
	},
	sectors: {
		eyebrow: 'Who we work with',
		title: 'Automotive Businesses We Develop XR Solutions For',
		lead: 'We tailor each immersive experience to your business model, vehicle portfolio, audience and deployment environment.',
		items: [
			{
				title: 'Automotive OEMs and manufacturers',
				body: 'Support model launches, virtual design reviews, interactive vehicle feature presentations and training with a consistent set of digital vehicle assets.',
				icon: asset.icon('automotive-vehicle'),
			},
			{
				title: 'Car dealerships and distributors',
				body: 'Add 3D car configuration, digital showrooms, product demonstrations and interactive lead journeys to online and in-store customer experiences.',
				icon: asset.icon('digital-showroom-display'),
			},
			{
				title: 'Electric vehicle brands',
				body: 'Communicate EV features, charging concepts and battery systems through accessible, interactive product demonstrations and approved educational modules.',
				icon: asset.icon('electric-vehicle-battery'),
			},
			{
				title: 'Service and component companies',
				body: 'Present complex automotive components in 3D and build guided AR workflows or VR technician training around approved procedures.',
				icon: asset.icon('vehicle-maintenance'),
			},
			{
				title: 'Fleet and mobility businesses',
				body: 'Support driver familiarization, customer onboarding and training with repeatable simulations aligned to defined operational objectives.',
				icon: asset.icon('driver-safety'),
			},
			{
				title: 'Creative and advertising agencies',
				body: 'Partner with a specialist XR development team for automotive campaigns, product launches, dealership activations and exhibition experiences.',
				icon: asset.icon('brand-activation'),
			},
		],
	},
	portfolio: {
		eyebrow: 'Portfolio',
		title: 'Immersive Work Relevant to Automotive Experiences',
		lead: 'Explore completed EuphoriaXR portfolio projects that demonstrate applicable skills in automotive-related marketing and immersive commercial storytelling.',
		items: [
			{
				client: 'Total Parco',
				title: 'Interactive VR Motor Oil Product Launch',
				body: 'For the Quartz Robo automotive motor oil launch, EuphoriaXR collaborated with Total Parco and its agency to create a gamified VR brand experience. The team built 3D car models and a branded virtual environment with timed interactions, allowing visitors to discover the product through a hands-on activation.',
				tags: 'Automotive-related campaign · 3D vehicles · VR brand activation',
				icon: asset.icon('virtual-reality-headset'),
				href: 'https://euphoriaxr.com/work/total-parco-virtual-reality-experience/',
				cta: 'View project',
			},
			{
				client: 'TTEC',
				title: '360° Immersive Business Experience',
				body: 'EuphoriaXR developed a branded 360-degree video and VR application to help TTEC communicate its operations to prospective customers and employees. Kiosk and presenter modes supported structured demonstrations applicable to guided automotive showroom and sales experiences.',
				tags: 'Adjacent B2B portfolio · 360° content · VR presentation',
				icon: asset.icon('virtual-reality-headset'),
				href: '/portfolio/',
				cta: 'View project',
			},
		],
		cta: { href: '/portfolio/', label: 'View our full portfolio' },
	},
	benefits: {
		eyebrow: 'Business outcomes',
		title: 'Business Benefits of Automotive AR & VR Solutions',
		lead: 'Design experiences that can be evaluated against real sales, engagement and training objectives, instead of pursuing technology for its own sake.',
		items: [
			{
				title: 'Better vehicle understanding',
				body: 'Allow customers to examine features, compare variants and see selected components in context.',
				icon: asset.icon('vehicle-visibility'),
			},
			{
				title: 'Richer sales conversations',
				body: 'Give dealer staff interactive tools that make product explanations more specific and useful.',
				icon: asset.icon('customer-engagement'),
			},
			{
				title: 'Remote product access',
				body: 'Extend model exploration beyond local vehicle inventory and physical showroom hours.',
				icon: asset.icon('remote-access'),
			},
			{
				title: 'Repeatable skills practice',
				body: 'Give learners consistent scenarios and feedback before approved practical training.',
				icon: asset.icon('quality-validation'),
			},
			{
				title: 'More flexible product launches',
				body: 'Showcase multiple models and options digitally when transporting physical vehicles is impractical.',
				icon: asset.icon('brand-activation'),
			},
			{
				title: 'Reusable vehicle content',
				body: 'Plan modular 3D assets and configurations for future campaigns, models and showroom locations.',
				icon: asset.icon('reusable-vehicle-assets'),
			},
			{
				title: 'Measurable engagement',
				body: 'Track agreed actions such as feature exploration, enquiry submissions and training completions.',
				icon: asset.icon('automotive-analytics'),
			},
			{
				title: 'Scalable deployment',
				body: 'Build around supported devices, configurable content and location-specific requirements.',
				icon: asset.icon('custom-xr-development'),
			},
		],
		outcomes: {
			title: 'Track agreed project outcomes',
			lead: 'Set the measurement plan before development.',
			items: [
				{
					title: 'Vehicle interactions',
					body: 'Model views, feature selections and configurator sessions.',
				},
				{
					title: 'Sales enquiries',
					body: 'Opt-in lead submissions or test-drive booking clicks.',
				},
				{
					title: 'Training performance',
					body: 'Module completion and criteria approved by your training team.',
				},
			],
		},
	},
	process: {
		eyebrow: 'Our development process',
		title: 'Our Automotive AR & VR',
		titleLine2: 'Development Process',
		lead: 'From the initial automotive brief to a tested experience, we agree on scope, deliverables and acceptance criteria at each stage.',
		steps: [
			{
				n: '01',
				title: 'Discovery and project strategy',
				body: 'Define the business goal, audience, vehicle models, intended platform, integration needs, budget and launch milestones.',
			},
			{
				n: '02',
				title: 'Experience design',
				body: 'Map the customer or learner journey, create interaction flows and establish the visual direction with your brand or training team.',
			},
			{
				n: '03',
				title: '3D asset preparation',
				body: 'Review available CAD or model files under agreed permission, create or optimize vehicle geometry, textures, materials and animations.',
			},
			{
				n: '04',
				title: 'Custom XR development',
				body: 'Build the approved configurator, AR experience, VR simulation or web application and implement scoped functionality and integrations.',
			},
			{
				n: '05',
				title: 'Testing and validation',
				body: 'Test performance, usability, device compatibility, model accuracy and approved interactions with the relevant stakeholders.',
			},
			{
				n: '06',
				title: 'Deployment and ongoing support',
				body: 'Prepare documentation, release or install the experience and agree on support, analytics, maintenance and content updates.',
			},
		],
	},
	enterprise: {
		eyebrow: 'Enterprise integration',
		title: 'Enterprise Integration & Automotive Deployment',
		lead: 'We scope the technical architecture around your existing systems and where the experience will be used, whether that is a dealership website, service center, training facility or exhibition.',
		image: asset.image('automotive-xr-enterprise-deployment'),
		imageAlt: 'Automotive XR enterprise deployment across dealership and training environments',
		items: [
			'Convert approved CAD and 3D source assets into optimized, interactive vehicle models',
			'Integrate with product catalogs, CRM, dealership management or booking systems where APIs and access allow',
			'Connect learning modules to an LMS or agreed reporting workflow when required',
			'Plan browser and device compatibility, offline options and dealership kiosk configuration',
			'Define permissions, consent, secure asset handling and NDA requirements before transferring confidential vehicle data',
			'Prepare multi-location rollout, localization, handover and maintenance within the agreed scope',
		],
	},
	whyChoose: {
		eyebrow: 'Why EuphoriaXR',
		title: 'Why Partner With EuphoriaXR for Automotive XR Development?',
		lead: 'Work with a custom AR and VR development company that brings creative production and software engineering together for your automotive brief.',
		agency: {
			label: 'XR development for creative agencies',
			href: '/ar-vr-development-solutions-for-creative-agencies/',
		},
		items: [
			{
				title: 'Purpose-built development',
				body: 'Build the experience around your vehicle range, brand standards and user workflow rather than a generic template.',
				icon: asset.icon('custom-xr-development'),
			},
			{
				title: '3D production capability',
				body: 'Create, adapt and optimize digital vehicle content, interactive materials and product animations around approved references.',
				icon: asset.icon('3d-vehicle-model'),
			},
			{
				title: 'Cross-platform approach',
				body: 'Select mobile AR, WebAR, interactive displays or VR according to the users and intended setting.',
				icon: asset.icon('digital-showroom-display'),
			},
			{
				title: 'Creative collaboration',
				body: 'Collaborate directly with automotive businesses or alongside their advertising and creative agencies.',
				icon: asset.icon('customer-engagement'),
			},
			{
				title: 'Practical technical planning',
				body: 'Assess asset readiness, integration dependencies, hardware and acceptance criteria before development.',
				icon: asset.icon('quality-validation'),
			},
			{
				title: 'Long-term experience planning',
				body: 'Plan for future models, updates and deployment to additional locations, subject to agreed scope.',
				icon: asset.icon('reusable-vehicle-assets'),
			},
		],
	},
	relatedServices: {
		eyebrow: 'Related services',
		title: 'Explore Related XR Services & Industries',
		items: [
			{
				title: 'Augmented reality development',
				body: 'Custom AR applications for physical product and workplace interactions.',
				href: '/services/augmented-reality-development-company/',
			},
			{
				title: 'Virtual reality development',
				body: 'Immersive environments, interactive simulations and product experiences.',
				href: '/services/virtual-reality-development-company/',
			},
			{
				title: 'AR product configurators',
				body: 'Real-time customization with interactive 3D product models.',
				href: '/services/product-configurator/',
			},
			{
				title: 'Virtual reality training',
				body: 'Scenario-based learning experiences designed around specific workflows.',
				href: '/services/virtual-reality-training/',
			},
			{
				title: 'WebAR and WebVR development',
				body: 'Browser-accessible XR experiences for compatible devices.',
				href: '/services/webar-development/',
			},
			{
				title: 'VR simulator development',
				body: 'Custom simulators for training, familiarization and product experiences.',
				href: '/services/vr-simulators/',
			},
		],
	},
	bottomCta: {
		heading: "Let's Build Your Next Automotive XR Experience",
		body: 'Tell us what you are planning, whether it is a vehicle configurator, immersive showroom, automotive training simulation or branded activation. We will help shape a practical development scope for your goals, assets and intended users.',
		cta: { href: '/contact/', label: 'Discuss your project' },
		image: asset.image('automotive-xr-enterprise-deployment'),
		imageAlt: 'Automotive XR deployment ready for dealership and enterprise rollout',
	},
	faqs: [
		{
			question: 'What are AR and VR solutions for the automotive industry?',
			answer:
				'Automotive AR adds digital vehicle content or instructions to the physical environment, while VR creates a fully immersive virtual experience. EuphoriaXR develops custom automotive applications including interactive 3D car configurators, virtual dealerships, test-drive simulations, technical training and immersive marketing.',
		},
		{
			question: 'How can car dealerships use augmented reality?',
			answer:
				'Dealerships can use AR to show real-scale vehicle models, compare configurations, demonstrate accessories and explain vehicle features on supported devices. A tailored AR experience can connect product discovery with enquiries or test-drive bookings when those integrations are included.',
		},
		{
			question: 'Can EuphoriaXR develop a custom 3D car configurator?',
			answer:
				'Yes. We can develop a vehicle configurator around your approved model assets, trim combinations, colors, materials, accessories and business rules. Pricing, inventory and lead routing can be scoped if the necessary systems and data are available.',
		},
		{
			question: 'How much does an automotive AR or VR application cost?',
			answer:
				'Cost depends on the number and complexity of vehicle models, interaction requirements, platform, 3D production, integrations, testing, hardware and support. Share your brief, assets and budget range so we can prepare a project-specific scope and proposal.',
		},
		{
			question: 'How long does automotive XR development take?',
			answer:
				'Delivery timelines depend on asset readiness, number of vehicle variants, complexity, review cycles, integrations and device testing. We assess these factors and agree on milestones before development rather than quoting a universal timeline.',
		},
		{
			question: 'Can you use our existing vehicle CAD and 3D models?',
			answer:
				'Yes, if you have permission to share them. We assess the format, geometry, material data, detail level and licensing restrictions. CAD files often need conversion and optimization for interactive web, AR or VR performance.',
		},
		{
			question: 'Can virtual car showrooms work without a VR headset?',
			answer:
				'Yes. A browser-based 3D vehicle showroom can support compatible computers, tablets and phones without a dedicated headset. VR is an optional immersive presentation mode where it serves a specific customer experience.',
		},
		{
			question: 'How can VR be used for automotive technician training?',
			answer:
				'VR can support approved inspection, component identification and maintenance procedure practice with guided scenarios and feedback. Subject-matter experts must validate the training. Simulations supplement required practical training and certification.',
		},
		{
			question: 'Can automotive XR applications integrate with dealership websites and systems?',
			answer:
				'Yes, where technically feasible. We assess APIs, authentication, vehicle data, CMS compatibility, CRM or dealership management systems and the desired customer journey. The integration scope is confirmed during discovery.',
		},
		{
			question: 'Do you provide ongoing automotive XR application support?',
			answer:
				'We can plan maintenance, content updates, device compatibility reviews, new vehicle variants and rollout support. The exact service level and responsibilities are agreed in your project proposal.',
		},
	],
	faqLead:
		'Answers to common questions from automotive brands, dealerships, training teams and agencies planning an XR project.',
	talk: {
		title: "Let's Build Your Next Automotive XR Experience",
		subRest: ' on automotive AR/VR development.',
	},
} as const;
