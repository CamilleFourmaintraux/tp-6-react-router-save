import { useEffect, useRef, useState } from 'react';
import CommentList from './CommentList';
import { Video } from './types';
import { PageProps } from './Navigator'; // <-- attention dépendance croisée, VideoDetail <-> Navigator, c'est mal

export default function VideoDetail({ navigate, params: { id } }: PageProps) {
	// gestion des infos de la vidéo
	const [video, setVideo] = useState<Video | null>(null);
	useEffect(() => {
		fetchDetail();
	}, [id]);

	// appels AJAX
	function fetchDetail() {
		fetch(`http://localhost:8080/api/videos/${id}`)
			.then(response => response.json())
			.then(setVideo);
	}
	// gestion des likes/dislike
	function handleLikeClick() {
		fetch(`http://localhost:8080/api/videos/${id}/likes`, {
			method: 'POST',
		}).then(fetchDetail);
	}
	function handleDislikeClick() {
		fetch(`http://localhost:8080/api/videos/${id}/dislikes`, {
			method: 'POST',
		}).then(fetchDetail);
	}

	// gestion player
	const videoRef = useRef<HTMLVideoElement>(null);
	function handlePlayClick() {
		videoRef.current?.play();
	}
	function handlePauseClick() {
		videoRef.current?.pause();
	}
	// bouton retour
	function handleBackPress() {
		navigate('list');
	}

	// premier render sans vidéo
	if (!video || id != video.id) {
		return <div className="videoDetail is-loading"></div>;
	}
	// render suivants avec une vidéo renseignée dans le state
	const { title, description, file, likes, dislikes } = video;
	return (
		<div className="videoDetail">
			<button className="backButton" onClick={handleBackPress}>
				&lt; Retour
			</button>
			<video
				style={{ width: '100%', backgroundColor: 'black' }}
				height="400"
				controls
				src={'./uploads/' + file}
				ref={videoRef}
			></video>
			<button onClick={handlePlayClick}>play</button>
			<button onClick={handlePauseClick}>pause</button>
			<header>
				<h1>{title}</h1>
				<div className="likesContainer">
					<button className="like" onClick={handleLikeClick}>
						{likes}
					</button>
					<button className="dislike" onClick={handleDislikeClick}>
						{dislikes}
					</button>
				</div>
			</header>
			{description && <p>{description}</p>}
			<CommentList video={video} />
		</div>
	);
}
