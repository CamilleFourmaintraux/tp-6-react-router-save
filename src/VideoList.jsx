import { useEffect, useState } from 'react';
import VideoThumbnail from './VideoThumbnail';

export default function VideoList({ navigate }) {
	const [videos, setVideos] = useState([]);

	// après le premier render simulation d'un chargement AJAX
	useEffect(() => {
		fetch('http://localhost:8080/api/videos')
			.then(response => response.json())
			.then(data => setVideos(data));
	}, []);

	const classNames = `videoList ${videos?.length ? '' : 'is-loading'}`;
	return (
		<div className="container">
			<header>
				<h1>Recommandations</h1>
			</header>
			<div className={classNames}>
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
