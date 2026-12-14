import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
	S.list()
		.title('Website content')
		.items([
			S.listItem()
				.title('Pages')
				.child(
					S.list()
						.title('Pages')
						.items([
							S.listItem()
								.title('Main Pages')
								.schemaType('sitePage')
								.child(
									S.documentTypeList('sitePage')
										.title('Main Pages')
										.defaultOrdering([{ field: 'title', direction: 'asc' }]),
								),
							S.listItem()
								.title('Services')
								.schemaType('servicePage')
								.child(
									S.documentTypeList('servicePage')
										.title('Services')
										.defaultOrdering([{ field: 'title', direction: 'asc' }]),
								),
							S.listItem()
								.title('Industries')
								.schemaType('industryPage')
								.child(
									S.documentTypeList('industryPage')
										.title('Industries')
										.defaultOrdering([{ field: 'title', direction: 'asc' }]),
								),
							S.listItem()
								.title('Case-study / projects')
								.schemaType('caseStudy')
								.child(
									S.documentTypeList('caseStudy')
										.title('Case-study / projects')
										.defaultOrdering([{ field: 'title', direction: 'asc' }]),
								),
						]),
				),
			S.listItem()
				.title('Blogs')
				.child(
					S.list()
						.title('Blogs')
						.items([
							S.listItem()
								.title('All blogs')
								.schemaType('post')
								.child(
									S.documentTypeList('post')
										.title('All blogs')
										.defaultOrdering([{ field: 'publishedAt', direction: 'desc' }]),
								),
							S.listItem()
								.title('Categories')
								.schemaType('category')
								.child(S.documentTypeList('category').title('Categories')),
							S.listItem()
								.title('Authors')
								.schemaType('author')
								.child(S.documentTypeList('author').title('Authors')),
							S.listItem()
								.title('Topics')
								.schemaType('topic')
								.child(S.documentTypeList('topic').title('Topics')),
						]),
				),
			S.listItem()
				.title('Case-studies / projects')
				.schemaType('caseStudy')
				.child(
					S.documentTypeList('caseStudy')
						.title('Case-studies / projects')
						.defaultOrdering([{ field: 'title', direction: 'asc' }]),
				),
			S.listItem()
				.title('Media')
				.child(
					S.list()
						.title('Media')
						.items([
							S.listItem()
								.title('All images')
								.child(
									S.documentTypeList('sanity.imageAsset')
										.title('All images')
										.defaultOrdering([{ field: '_updatedAt', direction: 'desc' }]),
								),
						]),
				),
		]);
