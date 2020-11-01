import { useState } from 'react';
import VideoList from './VideoList';
import VideoDetail from './VideoDetail';
import VideoForm from './VideoForm';

export default function Navigator() {
	const [{ currentPage, params }, setState] = useState({
		currentPage: 'form',
		params: {},
	});

	function push(page, params = {}) {
		setState({
			currentPage: page,
			params,
		});
	}
	switch (currentPage) {
		case 'list':
			return <VideoList push={push} params={params} />;
		case 'detail':
			return <VideoDetail push={push} params={params} />;
		case 'form':
			return <VideoForm push={push} params={params} />;
	}
	return null;
}
