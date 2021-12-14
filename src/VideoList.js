import { useState, useEffect } from 'react';
import VideoThumbnail from './VideoThumbnail';

export default function VideoList({ navigate }) {
	const [videos, setVideos] = useState([]);

	useEffect(() => {
		fetch('http://localhost:8080/api/videos')
			.then(response => response.json())
			.then(setVideos);
	}, []); // équivalent du componentDidMount

	return (
		<div className="container">
			<header>
				<h1>Recommandations</h1>
			</header>
			<div className={`videoList ${videos?.length ? '' : 'is-loading'}`}>
				{videos.map(video => (
					<VideoThumbnail
						onClick={() => navigate('detail', { id: video.id })}
						video={video}
						key={video.id}
					/>
				))}
			</div>
		</div>
	);
}
