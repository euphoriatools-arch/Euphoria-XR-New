import { authorType } from './author';
import { blockContentType } from './blockContent';
import { caseStudyType } from './caseStudy';
import { categoryType } from './category';
import { industryPageType } from './industryPage';
import { postType } from './post';
import { servicePageType } from './servicePage';
import { sitePageType } from './sitePage';
import { topicType } from './topic';

export const schemaTypes = [
	blockContentType,
	authorType,
	categoryType,
	topicType,
	postType,
	sitePageType,
	servicePageType,
	industryPageType,
	caseStudyType,
];
