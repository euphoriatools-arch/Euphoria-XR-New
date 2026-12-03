export const digitalTwinServiceSlug = 'services/digital-twin-development';

export const digitalTwinPage = {
	heroLines: ['Digital Twin', 'Development Company'] as const,
	summary:
		'We develop custom digital twin solutions that connect physical assets, operational data, and interactive 3D environments, helping enterprises monitor performance, simulate scenarios, and make informed operational decisions.',
	heroCta: { href: '/contact/', label: 'Discuss Your Digital Twin Project' },
	heroImage: '/digital-twin/hero.webp',
	capabilities: {
		eyebrow: 'Capabilities',
		items: [
			{ label: '3D Modeling', icon: '/digital-twin/icons/box.png' },
			{ label: 'Data Integration', icon: '/digital-twin/icons/data.png' },
			{ label: 'Simulation', icon: '/digital-twin/icons/gear.png' },
			{ label: 'Visualization', icon: '/digital-twin/icons/eye.png' },
		],
	},
	credibility: {
		eyebrow: 'What Is a Digital Twin?',
		headline:
			'Connecting Physical Assets With Virtual Models to Understand Real-World Performance, Behavior, and Changing Operational Conditions',
		body: 'A digital twin is a virtual representation of a physical asset, system, or process that uses real-world data to reflect its changing conditions and behavior. Unlike a static 3D model, a digital twin combines asset information, sensor data, and computational models to support monitoring, simulation, and analysis.',
		bodyExact:
			'By bridging physical and digital environments, digital twin technology enables businesses to evaluate operational scenarios, identify potential issues, optimize asset performance, and make data-driven decisions before implementing changes in the real world.',
		image: '/digital-twin/illustrations/physical-digital.png',
		counters: [
			{ value: '10+', label: 'Years in immersive 3D and XR delivery' },
			{ value: '300+', label: 'Successful projects launched' },
			{ value: '50+', label: 'Platforms and devices supported' },
			{ value: '100%', label: 'Client satisfaction focus' },
		],
	},
	services: {
		title: 'Digital Twin Development Services',
		lead: 'We develop custom digital twin solutions that bring together software engineering, 3D modeling, IoT connectivity, and advanced simulation to address complex engineering and operational challenges.',
		cta: { href: '/contact/', label: 'Talk to Our Digital Twin Experts' },
		items: [
			{
				title: 'Digital Twin Consulting',
				body: 'Our digital twin consulting services help businesses identify high-value use cases, assess data readiness, and define technical requirements. We establish the architecture, technology stack, and implementation roadmap around your operational objectives.',
			},
			{
				title: 'Custom Digital Twin Development',
				body: 'We build custom digital twin software that represents physical assets, interconnected systems, and operational processes. Each solution incorporates the data models, interactive features and analytical capabilities required for its intended application.',
			},
			{
				title: '3D Digital Twin Modeling',
				body: 'We convert CAD files, BIM models, point clouds, and engineering specifications into interactive 3D digital twins, optimizing geometry, visual fidelity, and rendering performance for web, desktop, and immersive platforms.',
			},
			{
				title: 'IoT & Enterprise Data Integration',
				body: 'We connect digital twins with IoT sensors, industrial equipment, and enterprise software through APIs and communication protocols. Data synchronization keeps virtual assets aligned with their physical counterparts.',
			},
			{
				title: 'Digital Twin Simulation',
				body: 'We develop virtual simulation environments for evaluating equipment behavior, production workflows, and operating conditions. Businesses can test alternative configurations, identify bottlenecks, and validate engineering decisions before physical implementation.',
			},
			{
				title: 'AI Analytics & Condition Monitoring',
				body: 'We incorporate data visualization, machine learning, and condition-monitoring capabilities into digital twin applications to identify anomalies, track equipment performance, and support predictive maintenance using validated analytical models.',
			},
			{
				title: 'Immersive Digital Twin Development',
				body: 'We combine digital twin technology with AR, VR, and mixed reality to create spatial interfaces for equipment inspection, facility exploration, engineering collaboration, and interactive visualization of operational data.',
			},
			{
				title: 'Deployment & Lifecycle Support',
				body: 'We support digital twin deployment, system testing, performance optimization, and ongoing maintenance. Our development approach accommodates changing asset configurations, additional data sources, and evolving enterprise requirements.',
			},
		],
	},
	architecture: {
		eyebrow: 'Architecture',
		title: 'How a Digital Twin Works',
		lead: 'Digital twins combine physical asset information, connected data sources, and computational models to create dynamic digital representations. As operational conditions change, synchronized data updates the virtual model, enabling businesses to monitor performance, simulate behavior, and evaluate potential improvements.',
		note: 'Continuous or periodic data synchronization keeps digital twins aligned with physical assets, while model validation helps maintain accuracy and reliability throughout the asset lifecycle.',
		steps: [
			{
				title: 'Physical system',
				body: 'Assets, equipment, facilities',
				icon: '/digital-twin/icons/box.png',
			},
			{
				title: 'Data connection',
				body: 'Sensors, APIs, records',
				icon: '/digital-twin/icons/link.png',
			},
			{
				title: 'Twin model',
				body: 'Identity, state, relationships',
				icon: '/digital-twin/icons/data.png',
			},
			{
				title: 'Insights & action',
				body: 'Dashboards, scenarios, XR',
				icon: '/digital-twin/icons/chart.png',
			},
		],
	},
	types: {
		eyebrow: 'Types',
		title: 'Digital Twin Types',
		lead: 'Explore Different Types of Digital Twins for Individual Components, Industrial Assets, Connected Systems and Operational Processes',
		items: [
			{
				title: 'Component Digital Twin',
				body: 'Represents individual components such as motors, sensors, bearings and valves to monitor operating conditions, analyze performance and identify potential component-level failures.',
				icon: '/digital-twin/icons/bolt.png',
			},
			{
				title: 'Asset Digital Twin',
				body: 'Combines engineering models and operational data to represent complete machines, vehicles or equipment, supporting performance analysis, condition monitoring and asset lifecycle management.',
				icon: '/digital-twin/icons/asset.png',
			},
			{
				title: 'System Digital Twin',
				body: 'Connects multiple assets within a unified digital environment to analyze equipment interactions, system dependencies and the collective performance of interconnected infrastructure.',
				icon: '/digital-twin/icons/link.png',
			},
			{
				title: 'Process Digital Twin',
				body: 'Replicates operational workflows, production sequences and resource movements to identify bottlenecks, evaluate alternative scenarios and improve process efficiency.',
				icon: '/digital-twin/icons/gear.png',
			},
		],
	},
	solutions: {
		eyebrow: 'Solutions',
		title: 'Enterprise Digital Twin Solutions',
		lead: 'Enterprise Digital Twin Solutions for Improving Asset Performance, Operational Efficiency, Engineering Decisions and Workforce Productivity',
		body: 'We develop purpose-built digital twin applications that help enterprises address operational challenges, evaluate engineering decisions, and gain greater visibility into complex physical environments.',
		items: [
			{
				title: 'Asset Performance Monitoring',
				body: 'Monitor equipment conditions, operating parameters, and historical performance through connected digital models that help teams identify irregularities and understand asset behavior.',
				icon: '/digital-twin/icons/eye.png',
			},
			{
				title: 'Predictive Maintenance',
				body: 'Analyze equipment telemetry, historical records, and condition-monitoring data to anticipate potential failures, prioritize maintenance activities, and reduce unplanned downtime.',
				icon: '/digital-twin/icons/chart.png',
			},
			{
				title: 'Operational Simulation',
				body: 'Test production scenarios, facility layouts, equipment configurations and resource allocation virtually to evaluate operational improvements before committing to physical changes.',
				icon: '/digital-twin/icons/gear.png',
			},
			{
				title: 'Smart Facility Management',
				body: 'Combine BIM models, building systems and equipment information within interactive digital twins to support space planning, infrastructure monitoring and facility maintenance.',
				icon: '/digital-twin/icons/building.png',
			},
			{
				title: 'Product Design & Engineering Validation',
				body: 'Evaluate product configurations, component interactions and engineering assumptions through virtual simulations, reducing reliance on physical prototypes and supporting informed design decisions.',
				icon: '/digital-twin/icons/check.png',
			},
			{
				title: 'Immersive Workforce Training',
				body: 'Use digital asset models to develop immersive training environments where employees can practice equipment operation, maintenance procedures, and safety protocols without disrupting active operations.',
				icon: '/digital-twin/icons/users.png',
			},
		],
	},
	industries: {
		eyebrow: 'Industries',
		title: 'Industry-Specific Digital Twin Solutions',
		lead: 'Apply digital twin technology across manufacturing, infrastructure, logistics, healthcare, and other asset-intensive industries.',
		items: [
			{
				title: 'Industrial & Manufacturing Digital Twins',
				body: 'Connected factory models help engineers evaluate production capacity, equipment performance, and bottlenecks.',
				icon: '/digital-twin/icons/factory.png',
				image: '/digital-twin/industries/industrial-manufacturing.webp',
				imageAlt: 'Engineers reviewing an industrial digital twin of a production line',
			},
			{
				title: 'Digital Twins for Architecture & Real Estate',
				body: 'BIM-connected building models help facility managers track energy usage, equipment status, and space utilization.',
				icon: '/digital-twin/icons/building.png',
				image: '/digital-twin/industries/architecture-real-estate.webp',
				imageAlt: 'Professionals reviewing a property digital twin of a commercial tower',
			},
			{
				title: 'Logistics & Warehouse Digital Twins',
				body: 'Simulate warehouse operations to assess picking routes, material flow, storage capacity, and equipment utilization.',
				icon: '/digital-twin/icons/box.png',
				image: '/digital-twin/industries/logistics-warehouse.webp',
				imageAlt: 'Warehouse team reviewing a live warehouse digital twin dashboard',
			},
			{
				title: 'Digital Twins for Energy & Utilities',
				body: 'Track transformer loads, turbine performance, and equipment conditions through connected models of energy infrastructure.',
				icon: '/digital-twin/icons/bolt.png',
				image: '/digital-twin/industries/energy-utilities.webp',
				imageAlt: 'Field engineers monitoring a grid operations digital twin on a tablet',
			},
			{
				title: 'Automotive & Mobility Digital Twins',
				body: 'Test vehicle configurations and assembly sequences virtually before committing to physical prototypes.',
				icon: '/digital-twin/icons/car.png',
				image: '/digital-twin/industries/automotive-mobility.webp',
				imageAlt: 'Design team reviewing a vehicle digital twin beside a physical SUV',
			},
			{
				title: 'Digital Twins for Healthcare',
				body: 'Evaluate patient flow, equipment availability, and hospital layouts using connected facility models.',
				icon: '/digital-twin/icons/heart.png',
				image: '/digital-twin/industries/healthcare.webp',
				imageAlt: 'Hospital operations team reviewing a hospital digital twin dashboard',
			},
		],
	},
	process: {
		eyebrow: 'Development Process',
		title: 'Our Digital Twin Development Process',
		lead: 'We define project goals, establish technical feasibility, and develop digital twins around validated asset models, data connections, and deployment requirements.',
		steps: [
			{
				num: '01',
				title: 'Discovery & Feasibility',
				body: 'Identify business objectives, asset requirements, data sources, and KPIs.',
				icon: '/digital-twin/icons/eye.png',
			},
			{
				num: '02',
				title: 'Modeling & Architecture',
				body: 'Define asset relationships, data structures, and interfaces.',
				icon: '/digital-twin/icons/code.png',
			},
			{
				num: '03',
				title: 'Prototyping',
				body: 'Build an interactive prototype to validate functionality with intended users.',
				icon: '/digital-twin/icons/box.png',
			},
			{
				num: '04',
				title: 'Development & Integration',
				body: 'Develop software, integrate asset data, and configure simulations.',
				icon: '/digital-twin/icons/link.png',
			},
			{
				num: '05',
				title: 'Testing & Validation',
				body: 'Verify model accuracy, synchronization, system performance, and user interactions.',
				icon: '/digital-twin/icons/shield.png',
			},
			{
				num: '06',
				title: 'Deployment & Maintenance',
				body: 'Deploy the application and establish monitoring and maintenance procedures.',
				icon: '/digital-twin/icons/cloud.png',
			},
		],
		cta: { href: '/contact/', label: 'Start Your Digital Twin Development' },
	},
	stack: {
		eyebrow: 'Technology & Platforms',
		title: 'Our Digital Twin Technology Stack',
		lead: 'We select development tools and integration technologies according to asset complexity, existing infrastructure, and specific operational requirements.',
		groups: [
			{
				name: '3D & Immersive Visualization',
				body: 'Unity, Unreal Engine, WebXR',
				icon: '/digital-twin/icons/box.png',
			},
			{
				name: 'Asset Modeling & Data Formats',
				body: 'CAD, BIM, IFC, 3D Scans',
				icon: '/digital-twin/icons/building.png',
			},
			{
				name: 'IoT & Enterprise Integration',
				body: 'REST APIs, MQTT, OPC UA',
				icon: '/digital-twin/icons/link.png',
			},
			{
				name: 'Data, Simulation & Infrastructure',
				body: 'Time-Series Databases, Cloud & Edge Computing, Simulation Models',
				icon: '/digital-twin/icons/cloud.png',
			},
		],
	},
	work: {
		eyebrow: 'Selected Work',
		title: 'Our Expertise in Simulation and Immersive Development',
		lead: 'Learn about our projects demonstrating expertise in interactive 3D modeling, immersive simulations, and virtual representations of real-world environments.',
		cta: { href: '/portfolio/', label: 'Explore Our Case Studies' },
		items: [
			{
				title: 'Inner Voyage VR Heart Simulation',
				meta: 'Healthcare | 3D Simulation',
				body: 'Interactive cardiac simulation for Meta Quest 3, visualizing heart anatomy, physiological responses, pressure changes, and rhythm variations.',
				image: 'lab' as const,
				href: '/portfolio/',
			},
			{
				title: 'Open Health VR Training',
				meta: 'Healthcare | Clinical Simulation',
				body: 'Interactive virtual clinic featuring patient assessments, medical data panels, guided inspections, and simulated clinical decision-making workflows.',
				image: 'vr' as const,
				href: '/portfolio/',
			},
			{
				title: 'KSU Stanford VR Learning',
				meta: 'Education | Immersive Training',
				body: 'Immersive academic and corporate environments featuring 360-degree video, multilingual subtitles, interactive playback controls and guided learning.',
				image: 'ridge' as const,
				href: '/portfolio/',
			},
		],
	},
	why: {
		eyebrow: 'Why Euphoria XR',
		title: 'Why Choose Our Digital Twin Developers',
		lead: 'We combine spatial computing expertise with disciplined software engineering and integration.',
		items: [
			{
				title: 'Outcome-Driven Development',
				body: 'We identify operational priorities and measurable success criteria before defining the features and scope of your twin.',
				icon: '/digital-twin/icons/chart.png',
			},
			{
				title: 'Immersive Technology Expertise',
				body: 'Our AR, VR, and real-time 3D expertise makes complex engineering information accessible through interactive spatial interfaces.',
				icon: '/digital-twin/icons/eye.png',
			},
			{
				title: 'Custom Software Architecture',
				body: 'We select architecture and integration methods around existing infrastructure, data availability, and performance.',
				icon: '/digital-twin/icons/bolt.png',
			},
			{
				title: 'Security & Data Governance',
				body: 'We address authentication, role-based permissions, secure data exchange, and information ownership during system design.',
				icon: '/digital-twin/icons/shield.png',
			},
			{
				title: 'Model Accuracy & Validation',
				body: 'We test simulated behavior against measured asset data and document acceptable accuracy thresholds.',
				icon: '/digital-twin/icons/check.png',
			},
			{
				title: 'Scalable Digital Twin Architecture',
				body: 'We structure asset models and data interfaces to accommodate additional equipment, changing workflows, and future integrations.',
				icon: '/digital-twin/icons/cloud.png',
			},
		],
	},
	engagement: {
		eyebrow: 'Engagement Models',
		title: 'Flexible Digital Twin Development Engagements',
		lead: 'Choose an engagement based on your project maturity, technical requirements, and budget.',
		items: [
			{
				label: '01',
				title: 'Digital Twin Consulting',
				body: 'Define objectives, integration requirements, and technical feasibility.',
			},
			{
				label: '02',
				title: 'Proof of Concept',
				body: 'Test model behavior and essential data connections.',
			},
			{
				label: '03',
				title: 'Full-Scale Development',
				body: 'Develop, integrate, validate, and deploy.',
			},
		],
		cta: { href: '/contact/', label: 'Find the Right Development Approach' },
	},
	related: {
		title: 'Look Into Our Complementary Development Services',
		items: [
			{
				href: '/services/extended-reality-development/',
				label: 'Extended Reality Development',
				body: 'Custom XR applications combining immersive visualization and spatial interactions.',
			},
			{
				href: '/services/apple-vision-pro-development/',
				label: 'Apple Vision Pro Development',
				body: 'Native visionOS applications for immersive spatial experiences.',
			},
			{
				href: '/services/ai-development-company/',
				label: 'AI Development',
				body: 'AI-powered applications for predictive analytics, intelligent automation, and decision-making.',
			},
			{
				href: '/services/augmented-reality-development-company/',
				label: 'Augmented Reality Development',
				body: 'Interactive AR applications connecting digital information with physical environments.',
			},
		],
	},
	faqs: {
		eyebrow: 'Answers',
		title: 'Frequently Asked Questions',
		lead: 'Direct answers to common technical and commercial questions about digital twin development.',
		items: [
			{
				question: 'How much does custom digital twin development cost?',
				answer:
					'Digital twin development costs depend on asset complexity, modeling requirements, data integrations, simulation capabilities, and deployment platforms. We provide project-specific estimates after assessing your technical requirements and business objectives.',
			},
			{
				question: 'How long does it take to develop a digital twin?',
				answer:
					'The development timeline depends on project scope, asset complexity, data availability, and integration requirements. A proof of concept typically requires less development time than a fully integrated enterprise digital twin.',
			},
			{
				question: 'What digital twin development services does Euphoria XR offer?',
				answer:
					'Our services cover digital twin consulting, custom software development, 3D asset modeling, IoT integration, operational simulation, immersive visualization, analytics and deployment support.',
			},
			{
				question: 'Can you integrate digital twins with our existing enterprise systems?',
				answer:
					'Yes. We design digital twin integrations around existing ERP, SCADA, IoT and building management systems using compatible APIs, communication protocols and data exchange mechanisms.',
			},
			{
				question: 'Can you develop a digital twin using our existing CAD or BIM models?',
				answer:
					'Yes. Existing CAD files, BIM models, point clouds, and engineering drawings can serve as the foundation for interactive digital twins, reducing the need to recreate asset geometry from scratch.',
			},
			{
				question: 'What technologies do you use for digital twin development?',
				answer:
					'Our technology approach includes Unity, Unreal Engine, WebXR, REST APIs, MQTT, OPC UA, and cloud infrastructure. Technology selection depends on visualization, simulation, connectivity, and deployment requirements.',
			},
			{
				question: 'Can you develop digital twins with AI and predictive maintenance capabilities?',
				answer:
					'Yes. Digital twins can incorporate machine learning, anomaly detection, and predictive analytics to support equipment monitoring and maintenance planning, depending on available operational data and model validation.',
			},
			{
				question: 'Can Euphoria XR develop digital twins for AR, VR and spatial computing platforms?',
				answer:
					'Yes. We develop immersive interfaces for digital twins across supported AR, VR and spatial computing platforms, enabling interactive equipment inspection, facility exploration and engineering visualization.',
			},
			{
				question: 'Do you provide ongoing digital twin maintenance and technical support?',
				answer:
					'Post-deployment support can include software updates, model revisions, integration maintenance, performance optimization and functionality expansion. Support arrangements are defined according to your operational requirements.',
			},
			{
				question: 'How do I get started with Euphoria XR\'s digital twin development services?',
				answer:
					'Contact our team to discuss your assets, existing infrastructure, available data, and business objectives. We assess technical feasibility and recommend an appropriate development scope, architecture, and implementation roadmap.',
			},
		],
	},
	talk: {
		title: 'Ready to Build Your Digital Twin?',
		sub: 'Tell us about your assets, data sources, intended users and operational goals. We can discuss the right starting point for your project.',
	},
};

export function isDigitalTwinPage(slug: string) {
	return slug === digitalTwinServiceSlug;
}
