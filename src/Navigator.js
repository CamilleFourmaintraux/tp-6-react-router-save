import { useState } from 'react';
import VideoList from './VideoList';
import VideoDetail from './VideoDetail';
import VideoForm from './VideoForm';

export default function Navigator() {
	const [{ currentPage, params }, setState] = useState({
		currentPage: 'form',
		params: {},
	});

	function navigate(page, params = {}) {
		setState({
			currentPage: page,
			params,
		});
	}
	switch (currentPage) {
		case 'list':
			return <VideoList navigate={navigate} params={params} />;
		case 'detail':
			return <VideoDetail navigate={navigate} params={params} />;
		case 'form':
			return <VideoForm navigate={navigate} params={params} />;
	}
	return null;
}
