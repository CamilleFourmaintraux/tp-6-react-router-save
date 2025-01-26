import { useEffect, useState } from 'react';
import { PageProps } from './Navigator'; // <-- attention dépendance croisée, VideoList <-> Navigator, c'est mal
import { Video } from './types';
import VideoThumbnail from './VideoThumbnail';

export default function VideoList({ navigate }: PageProps) {
	const [videos, setVideos] = useState<Video[]>([]);

	// après le premier render simulation d'un chargement AJAX
	useEffect(() => {
		fetch('http://localhost:8080/api/videos')
			.then(response => response.json())
			.then(setVideos);
	}, []);

	// gestion click thumbnail
	function handleThumbnailClick(id: number) {
		navigate('detail', { id }); // { id } = { id: id }
	}

	const classNames = `videoList ${videos?.length ? '' : 'is-loading'}`;
	return (
		<div className="container">
			<header>
				<h1>Recommandations</h1>
			</header>
			<div className={classNames}>
				{videos.map(video => (
					<VideoThumbnail
						onClick={handleThumbnailClick} // onClick est une prop "custom" de VideoThumbnail
						video={video}
						key={video.id}
					/>
				))}
			</div>
		</div>
	);
}
