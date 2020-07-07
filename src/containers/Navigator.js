import React from 'react';
import { connect } from 'react-redux';
import VideoList from './VideoList';
import VideoDetail from './VideoDetail';
import VideoForm from './VideoForm';

const Navigator = ({ navigation: { screen, params } }) => {
	switch (screen) {
		case 'list':
			return <VideoList params={params} />;
			break;
		case 'detail':
			return <VideoDetail params={params} />;
			break;
		case 'form':
			return <VideoForm params={params} />;
			break;
	}
	return null;
};

export default connect(state => ({
	navigation: state.navigation,
}))(Navigator);
