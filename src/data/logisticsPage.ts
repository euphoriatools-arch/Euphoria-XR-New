export const logisticsSlug = 'industries/logistics';

export function isLogisticsPage(slug: string) {
	return slug === logisticsSlug;
}

const asset = {
	icon: (name: string) => `/logistics/icons/${name}.svg`,
	image: (name: string) => `/logistics/images/${name}.webp`,
};

export const logisticsPage = {
	heroTitle: 'AR VR Solutions for Logistics and Supply Chain',
	summary:
		'Equip your teams with custom augmented reality, virtual reality and extended reality (XR) applications for warehouse operations, workforce training and supply chain visualization. Build around your workflows, devices and business goals.',
	heroCta: { href: '/contact/', label: 'Discuss your logistics XR project' },
	heroImage: asset.image('augmented-reality-warehouse-order-picking'),
	capabilityStrip: {
		heading: 'Immersive technology, built for logistics.',
		body: 'Explore our published development capabilities.',
		items: [
			{
				title: 'Augmented reality',
				icon: asset.icon('ar-inventory-identification'),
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
				title: 'Warehouse training',
				icon: asset.icon('logistics-warehouse'),
			},
		],
	},
	why: {
		eyebrow: 'The industry',
		title: 'Custom AR, VR & XR Development for Logistics and Supply Chain',
		titleLine1: 'Custom AR, VR & XR Development for Logistics',
		titleLine2: 'and Supply Chain',
		paragraphs: [
			'EuphoriaXR develops custom augmented reality (AR), virtual reality (VR) and extended reality (XR) solutions for warehousing, fulfillment, freight and supply chain operations. We build visual workflow guidance, immersive training simulations and interactive 3D environments that connect your people with the information and skills they need.',
			'Whether you manage a distribution network, operate a third-party logistics business or are developing a new logistics technology, we help select the right XR approach for your operational priorities. Our team scopes the content, software, devices, data connections and rollout with your operations and technology teams. Start with a targeted proof of concept or build a phased enterprise application.',
		],
		image: asset.image('custom-logistics-xr-development-warehouse-model'),
		imageAlt: 'Logistics XR team reviewing a custom warehouse digital model',
	},
	challenges: {
		eyebrow: 'Industry challenges',
		title: 'Logistics and Supply Chain Challenges We Help Solve',
		lead: 'Develop immersive solutions around the real operational challenges your teams face, rather than around technology for its own sake.',
		items: [
			{
				title: 'Picking and packing errors',
				body: 'Support order verification, item recognition and clear visual instructions at the point of work.',
				icon: asset.icon('warehouse-parcel'),
			},
			{
				title: 'Seasonal workforce onboarding',
				body: 'Give new employees repeatable virtual practice before they move into supervised operational training.',
				icon: asset.icon('warehouse-workforce'),
			},
			{
				title: 'Warehouse safety awareness',
				body: 'Present site-specific hazards and procedure rehearsals in a controlled simulated environment.',
				icon: asset.icon('warehouse-safety-shield'),
			},
			{
				title: 'Limited operational visibility',
				body: 'Make facility layouts, selected asset information and process flows easier to explore in 3D.',
				icon: asset.icon('3d-facility-model'),
			},
			{
				title: 'Inconsistent work procedures',
				body: 'Use approved digital instructions and training scenarios to reinforce standard workflows across sites.',
				icon: asset.icon('warehouse-learning-procedures'),
			},
			{
				title: 'Complex logistics planning',
				body: 'Visualize storage, fulfillment and freight networks for more informed discussions before physical changes.',
				icon: asset.icon('supply-chain-network'),
			},
		],
	},
	solutions: {
		eyebrow: 'Our solutions',
		title: 'AR & VR Development Solutions for Logistics and Supply Chain',
		lead: 'From hands-free warehouse guidance to immersive workforce simulations, commission an XR application built for your operations.',
		items: [
			{
				title: 'AR warehouse picking and packing solutions',
				body: 'Bring approved picking information into the employee’s working view. We develop AR applications for compatible smart glasses, tablets or mobile devices that show item identifiers, bin locations, task sequences and order-verification prompts. Where supported, barcode scanning and order data from your warehouse management system can guide the next task. We validate tracking, user comfort, workflow timing and exception handling in a pilot before rollout.',
				image: asset.image('augmented-reality-warehouse-order-picking'),
			},
			{
				title: 'VR warehouse training and employee onboarding',
				body: 'Give new and seasonal staff a structured way to familiarize themselves with your warehouse before entering live operations. We develop realistic virtual warehouse environments with guided walkthroughs, picking and packing exercises, equipment awareness and role-specific task scenarios. Training can include configurable feedback, knowledge checks and agreed performance measures. Your subject matter experts validate the procedures; we build the repeatable digital learning experience around them.',
				image: asset.image('virtual-reality-warehouse-employee-onboarding'),
			},
			{
				title: 'AR inventory management and asset tracking',
				body: 'Help inventory teams identify, locate and review goods through supported mobile or wearable interfaces. We develop visual asset lookup, product identification, inventory discrepancy prompts and location guidance using approved labels, digital identifiers and existing data sources. Barcode, QR or RFID integrations are assessed for compatibility. The application supports the warehouse inventory record rather than replacing your system of record; live updates depend on authorized data access and reliable connectivity.',
				image: asset.image('ar-warehouse-inventory-management'),
			},
			{
				title: 'VR forklift and material handling simulators',
				body: 'Develop realistic virtual familiarization experiences for forklift controls, pallet handling, conveyor awareness and equipment-specific scenarios. We can scope fixed simulators, compatible controllers, virtual environments and instructor-defined assessments around your training objectives. Human factors, safe physical setup and simulation fidelity are assessed during development. VR supplements, rather than replaces, required supervised practical training, workplace evaluation and operator authorization.',
				image: asset.image('virtual-reality-forklift-training-simulator'),
			},
			{
				title: 'Immersive warehouse safety and compliance training',
				body: 'Train teams to recognize workplace hazards and rehearse approved response procedures through interactive scenarios. We build immersive experiences for warehouse traffic awareness, safe working practices, site orientation and emergency preparedness using content validated by your safety and training specialists. Scenarios can offer repeatable decision-making exercises and structured feedback. The software supports your safety program; it does not certify regulatory compliance or eliminate the need for practical instruction.',
				image: asset.image('immersive-warehouse-safety-training'),
			},
			{
				title: 'Warehouse digital twins and 3D facility visualization',
				body: 'Transform approved facility drawings, CAD models and operational data into an interactive 3D warehouse environment. Managers can explore rack layouts, docking areas, equipment positions and proposed process changes before making physical modifications. We can develop static virtual replicas or connected digital twins with defined data feeds and update rules. Live synchronization, simulation logic and data accuracy are separately scoped and tested against your operational requirements.',
				image: asset.image('warehouse-digital-twin-facility-visualization'),
			},
			{
				title: 'AR-assisted cargo loading and operational guidance',
				body: 'Develop context-aware visual guidance for shipment checks, dock workflow familiarization, loading documentation and approved cargo-handling tasks. Mobile or wearable AR can present item identifiers, verification prompts and procedure references where employees need them. We assess the suitability of tracking, connectivity and devices around the loading environment. Guidance complements approved procedures, physical checks and site safety controls; it is not a substitute for them.',
				image: asset.image('ar-assisted-cargo-loading-verification'),
			},
			{
				title: 'VR transportation and fleet safety training',
				body: 'Build virtual training scenarios for transportation teams, fleet operators and driver awareness programs. We develop fixed or headset-based simulation experiences around hazard recognition, situational awareness and organization-specific training goals. With approved content, scenarios can capture agreed decisions and completion metrics. The application is used in a controlled training environment and does not replace licensing, supervised driving instruction or required practical evaluation.',
				image: asset.image('vr-commercial-fleet-driving-simulator'),
			},
			{
				title: 'Immersive supply chain visualization and logistics demonstrations',
				body: 'Make complex logistics services easier to communicate through interactive freight network maps, digital distribution-center tours and 3D process demonstrations. We develop experiences for stakeholder briefings, sales teams and logistics technology providers using approved route, shipment and facility information. Delivery can include interactive screens, browsers or supported spatial hardware. Route optimization and live data feeds are separately scoped; the visualization does not make operational decisions by itself.',
				image: asset.image('immersive-supply-chain-network-visualization'),
			},
		],
	},
	sectors: {
		eyebrow: 'Who we work with',
		title: 'Logistics & Supply Chain Businesses We Develop XR Solutions For',
		lead: 'We tailor the experience to your facility, workforce, customer audience and enterprise systems.',
		items: [
			{
				title: 'Warehousing and distribution centers',
				body: 'Build operational guidance, virtual onboarding and interactive facility planning tools for distribution environments.',
				icon: asset.icon('logistics-warehouse'),
			},
			{
				title: '3PL and 4PL providers',
				body: 'Create reusable employee training, client demonstrations and workflow visualization for multi-site operations.',
				icon: asset.icon('supply-chain-network'),
			},
			{
				title: 'E-commerce fulfillment companies',
				body: 'Develop digital guidance for picking, packing, product verification and seasonal workforce preparation.',
				icon: asset.icon('warehouse-parcel'),
			},
			{
				title: 'Freight and transportation companies',
				body: 'Support fleet training scenarios, logistics network visualization and customer-facing digital demonstrations.',
				icon: asset.icon('freight-transport-truck'),
			},
			{
				title: 'Ports, terminals and cargo operators',
				body: 'Build immersive facility familiarization and approved cargo workflow training for controlled digital environments.',
				icon: asset.icon('cargo-port-crane'),
			},
			{
				title: 'Retail and wholesale supply chains',
				body: 'Present stockroom processes, inventory workflows and distribution operations through custom XR applications.',
				icon: asset.icon('logistics-route-map'),
			},
		],
	},
	portfolio: {
		eyebrow: 'Portfolio',
		title: 'Explore Our Immersive Training & Simulation Experience',
		lead: 'Relevant published projects in technical training and road safety awareness; not warehouse implementations.',
		items: [
			{
				client: 'ICAO',
				title: 'Aircraft Training VR Application',
				body: 'EuphoriaXR’s published ICAO project describes an interactive aircraft training application that enables users to explore and review modifications and technical procedures. The experience was developed for Meta Quest, WebGL and Android. It illustrates cross-platform immersive technical learning relevant to structured operations training.',
				tags: 'Technical training · Cross-platform VR · Meta Quest, WebGL, Android',
				icon: asset.icon('virtual-reality-headset'),
				href: 'https://euphoriaxr.com/work/virtual-reality-app-for-icao-aircraft-training/',
				cta: 'View the project',
			},
			{
				client: 'Metropolitan Street Smart',
				title: '360° Road Safety VR Experience',
				body: 'The Street Smart project, featured in our portfolio, uses interactive 360-degree scenarios to promote pedestrian and cyclist safety awareness in the Washington, DC metropolitan region. Its scenario-based format is relevant to fleet awareness and transport training. The project page credits CM&D for the activation.',
				tags: 'Road safety · 360° VR · Fleet awareness relevance',
				icon: asset.icon('logistics-training-target'),
				href: '/portfolio/',
				cta: 'View the project',
			},
		],
		cta: { href: '/portfolio/', label: 'Explore our full portfolio' },
	},
	midCta: {
		heading: 'Ready to Build Your Logistics XR Solution?',
		body: 'Share a workflow, training objective or visualization challenge. We will help define the right application, technical scope and pilot plan for your operation.',
		href: '/contact/',
		label: 'Discuss your logistics XR project',
		image: asset.image('enterprise-logistics-xr-system-integration'),
		imageAlt: 'Enterprise logistics XR system integration across warehouse operations',
	},
	benefits: {
		eyebrow: 'Business outcomes',
		title: 'Business Benefits of AR and VR in Logistics',
		lead: 'Set practical goals and measure results against your baseline rather than relying on generic improvement claims.',
		items: [
			{
				title: 'Order accuracy',
				body: 'Guide staff with verified task information and prompts that can support picking and packing accuracy.',
				icon: asset.icon('warehouse-parcel'),
			},
			{
				title: 'Consistent onboarding',
				body: 'Give employees a repeatable learning experience based on your approved processes.',
				icon: asset.icon('warehouse-workforce'),
			},
			{
				title: 'Safety awareness',
				body: 'Rehearse hazard recognition and decision-making away from live operations.',
				icon: asset.icon('warehouse-safety-shield'),
			},
			{
				title: 'Reduced training disruption',
				body: 'Practice selected tasks in virtual environments without occupying working equipment.',
				icon: asset.icon('repeatable-logistics-training'),
			},
			{
				title: 'Standardized procedures',
				body: 'Deliver consistent workflow instructions and scenario content across supported locations.',
				icon: asset.icon('warehouse-learning-procedures'),
			},
			{
				title: 'Operational visualization',
				body: 'Make complex layouts, asset information and process flows accessible to decision-makers.',
				icon: asset.icon('3d-facility-model'),
			},
			{
				title: 'Scalable training',
				body: 'Reuse and adapt digital environments as roles, sites and training requirements change.',
				icon: asset.icon('logistics-training-target'),
			},
			{
				title: 'Measurable performance',
				body: 'Capture agreed task completion, assessment and interaction data for program evaluation.',
				icon: asset.icon('logistics-performance-analytics'),
			},
		],
		outcomes: {
			title: 'Track agreed project outcomes',
			lead: 'Set the measurement plan before development.',
			items: [
				{
					title: 'Warehouse tasks',
					body: 'Pick verification, error rates and time per task during pilot.',
				},
				{
					title: 'Workforce learning',
					body: 'Completion, assessment scores and supervised readiness.',
				},
				{
					title: 'Operational use',
					body: 'Adoption, device uptime and confirmed workflow exceptions.',
				},
			],
		},
	},
	tech: {
		eyebrow: 'Technology and platforms',
		title: 'Technologies Powering Our Logistics XR Solutions',
		lead: 'Choose the platform and interaction model around device ergonomics, site safety, data requirements and rollout objectives.',
		items: [
			{
				icon: asset.icon('ar-inventory-identification'),
				title: 'Mobile AR and smart glasses',
				body: 'ARKit, ARCore and compatible wearables for approved visual guidance.',
			},
			{
				icon: asset.icon('virtual-reality-headset'),
				title: 'Virtual reality and simulators',
				body: 'Meta Quest, OpenXR and fixed simulator hardware where appropriate.',
			},
			{
				icon: asset.icon('interactive-logistics-display'),
				title: 'Mixed reality and spatial computing',
				body: 'Spatial interfaces and interactive 3D models on compatible platforms.',
			},
			{
				icon: asset.icon('interactive-logistics-display'),
				title: 'WebAR and WebVR',
				body: 'Browser-based immersive experiences on supported devices and browsers.',
			},
			{
				icon: asset.icon('3d-facility-model'),
				title: 'Real-time 3D',
				body: 'Unity, Unreal Engine and optimized simulation environments.',
			},
			{
				icon: asset.icon('xr-solution-design'),
				title: 'AI-enabled assistance',
				body: 'Optional approved knowledge-based guidance or adaptive feedback.',
			},
			{
				icon: asset.icon('supply-chain-network'),
				title: 'Digital twins',
				body: 'Facility models, contextual data and scoped connections to operational systems.',
			},
			{
				icon: asset.icon('custom-xr-development'),
				title: 'Mobile and desktop',
				body: 'Custom application interfaces for users, instructors and supervisors.',
			},
		],
	},
	enterprise: {
		eyebrow: 'Enterprise integration',
		title: 'Enterprise Logistics XR Integration & Deployment',
		lead: 'We plan the XR application around the systems your logistics organization already uses. Integration depends on authorized access, interfaces, data quality, connectivity and acceptance testing.',
		image: asset.image('enterprise-logistics-xr-system-integration'),
		imageAlt: 'Enterprise logistics XR integration with warehouse and supply chain systems',
		items: [
			'Warehouse management systems (WMS): item, location, order and task information',
			'Transportation management systems (TMS) and ERP: approved shipment, asset and business data',
			'Learning management systems (LMS): agreed training records, learning events and assessments',
			'Barcode, QR and RFID systems: device-compatible identification and verification workflows',
			'IoT-enabled data sources and authorized APIs: scoped near-real-time data or periodic synchronization',
			'Multi-location deployment: device management, authentication, offline behavior where feasible, testing and support',
		],
	},
	process: {
		eyebrow: 'Our development process',
		title: 'Our Logistics AR & VR',
		titleLine2: 'Development Process',
		lead: 'Move from a well-defined operational challenge to a tested application and a practical deployment plan.',
		steps: [
			{
				n: '01',
				title: 'Discovery and operational assessment',
				body: 'Map the current workflow, users, objectives, site constraints, existing systems and baseline measures.',
			},
			{
				n: '02',
				title: 'Solution strategy and prototyping',
				body: 'Select an interaction model, target devices and a representative pilot scenario. Validate usability with stakeholders.',
			},
			{
				n: '03',
				title: '3D environment and content creation',
				body: 'Create optimized facility and equipment models, interface assets and expert-approved scenario content.',
			},
			{
				n: '04',
				title: 'Custom XR development and integration',
				body: 'Develop application logic, interactions, data interfaces, security controls and agreed reporting features.',
			},
			{
				n: '05',
				title: 'Testing and pilot implementation',
				body: 'Evaluate technical performance, comfort, safety constraints, task accuracy and integration against acceptance criteria.',
			},
			{
				n: '06',
				title: 'Deployment and ongoing support',
				body: 'Prepare documentation, handover, rollout and agreed maintenance or content updates for the selected locations.',
			},
		],
	},
	whyChoose: {
		eyebrow: 'Why EuphoriaXR',
		title: 'Why Choose EuphoriaXR for Logistics XR Development?',
		lead: 'Work with a development team that connects immersive design, software engineering and your operational requirements.',
		agency: {
			label: 'Explore EuphoriaXR development services',
			href: '/services/augmented-reality-development-company/',
		},
		items: [
			{
				title: 'Custom enterprise XR development',
				body: 'Scope each solution around your actual warehouses, operating procedures, device environment and goals.',
				icon: asset.icon('custom-xr-development'),
			},
			{
				title: 'End-to-end development',
				body: 'Collaborate from discovery and experience design through 3D production, development and testing.',
				icon: asset.icon('xr-solution-design'),
			},
			{
				title: 'High-fidelity 3D environments',
				body: 'Create realistic digital facilities and equipment with content reviewed by your technical specialists.',
				icon: asset.icon('3d-facility-model'),
			},
			{
				title: 'Cross-platform capability',
				body: 'Evaluate supported mobile, web, wearable and headset options before selecting the right platform.',
				icon: asset.icon('interactive-logistics-display'),
			},
			{
				title: 'Industry-specific training',
				body: 'Build configurable role-based scenarios and agreed learning checkpoints for your training objectives.',
				icon: asset.icon('logistics-training-target'),
			},
			{
				title: 'Deployment planning',
				body: 'Define system access, pilot validation, handover and future support requirements before expansion.',
				icon: asset.icon('logistics-quality-validation'),
			},
		],
	},
	relatedServices: {
		eyebrow: 'Related services',
		title: 'Explore Our Related XR Development Services',
		items: [
			{
				title: 'Augmented reality development',
				body: 'Develop visual guidance and contextual information on compatible devices.',
				href: '/services/augmented-reality-development-company/',
			},
			{
				title: 'Virtual reality development',
				body: 'Build immersive virtual environments for training and operational visualization.',
				href: '/services/virtual-reality-development-company/',
			},
			{
				title: 'Virtual reality training',
				body: 'Create repeatable, role-specific learning experiences for your workforce.',
				href: '/services/virtual-reality-training/',
			},
			{
				title: 'VR simulators',
				body: 'Develop equipment, fleet and procedural familiarization simulations.',
				href: '/services/vr-simulators/',
			},
			{
				title: 'AR glasses development',
				body: 'Scope hands-free spatial guidance for supported smart glasses.',
				href: '/services/smart-glasses-app-development/',
			},
			{
				title: 'Spatial computing development',
				body: 'Build interactive spatial experiences using facility models and approved data.',
				href: '/services/spatial-computing/',
			},
		],
	},
	bottomCta: {
		heading: "Let's Build Your Next Logistics & Supply Chain XR Solution",
		body: 'Tell us about your warehouse, freight operation, training program or supply chain visualization project. We will help define an approach that fits your workflows, systems, users and deployment scope.',
		cta: { href: '/contact/', label: 'Discuss your project' },
		image: asset.image('enterprise-logistics-xr-system-integration'),
		imageAlt: 'Logistics XR solution ready for warehouse and supply chain deployment',
	},
	faqs: [
		{
			question: 'What AR and VR solutions does EuphoriaXR develop for logistics companies?',
			answer:
				'We develop custom AR warehouse picking and inventory guidance, VR onboarding and safety training, forklift and fleet familiarization simulators, 3D warehouse visualization, digital twins and immersive logistics demonstrations. We select the application, platform and integrations around your operational requirements.',
		},
		{
			question: 'How can augmented reality support warehouse order picking?',
			answer:
				'AR can show approved item, bin and order instructions within a compatible device interface. It can supplement barcode verification and guide exception workflows when connected to reliable authorized order data. Picking performance should be measured against your baseline in a pilot before a broader rollout.',
		},
		{
			question: 'Can you develop custom VR warehouse training simulations?',
			answer:
				'Yes. We build virtual warehouse environments, interactive task exercises, guided onboarding and scenario assessments using approved site procedures. Your operations and training teams validate the content and evaluation criteria; the simulation supplements supervised real-world learning.',
		},
		{
			question: 'Can AR applications integrate with existing warehouse management systems?',
			answer:
				'Yes, when the WMS or other enterprise platform provides compatible interfaces and authorized access. We review APIs, authentication, item and order data, synchronization, offline requirements and error handling before confirming the integration scope.',
		},
		{
			question: 'Can you develop forklift and material handling VR simulators?',
			answer:
				'Yes. We can scope VR equipment familiarization, approved handling scenarios and instructor-defined assessments. A VR simulator does not replace mandatory practical exercises, workplace evaluation or employer authorization. Device setup, training objectives and applicable requirements must be reviewed with your safety specialists.',
		},
		{
			question: 'How can digital twins support warehouse and supply chain planning?',
			answer:
				'Interactive digital facility models help stakeholders explore layouts, process flows and proposed changes. Connected digital twins can display selected operational data when appropriate interfaces, update rules and validated models are available. Predictive or optimization capabilities require separate modeling and verification.',
		},
		{
			question: 'Can logistics XR applications work across multiple distribution centers?',
			answer:
				'Yes, subject to the device, connectivity, localization, authentication and site-specific workflow requirements. We can scope a configurable core application and site-specific content, then test representative locations before a broader rollout.',
		},
		{
			question: 'Which AR and VR devices are suitable for logistics operations?',
			answer:
				'Mobile phones, rugged tablets, compatible smart glasses and supported VR or mixed reality headsets may be considered. The choice depends on required tracking, ergonomics, environment, PPE compatibility, accessibility and safety constraints. We assess these factors before recommending a device.',
		},
		{
			question: 'How much does custom logistics AR and VR development cost?',
			answer:
				'Development cost depends on the number of workflows or training modules, 3D content fidelity, platforms, hardware, integrations, testing and ongoing support. Share your business objective, expected user count, systems and budget range for a tailored scope and proposal.',
		},
		{
			question: 'How long does it take to develop and deploy a logistics XR solution?',
			answer:
				'Timelines depend on the application scope, data and content availability, approval cycles, hardware, integration complexity and pilot requirements. We define milestones after discovery and agree on testing and rollout conditions, rather than promising a universal delivery time.',
		},
	],
	faqLead: 'Direct answers for operations leaders, technology teams and enterprise procurement.',
	talk: {
		title: "Let's Build Your Next Logistics & Supply Chain XR Solution",
		subRest: ' on logistics AR/VR development.',
	},
} as const;
