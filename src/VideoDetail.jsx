import { useEffect, useRef, useState } from 'react';
import CommentForm from './CommentForm';
import CommentRenderer from './CommentRenderer';

export default function VideoDetail({ navigate, params: { id } }) {
	// gestion des infos de la vidéo
	const [video, setVideo] = useState(null);
	const [comments, setComments] = useState([]);
	useEffect(() => {
		fetchDetail();
		fetchComments();
	}, [id]);

	// appels AJAX
	function fetchDetail() {
		fetch(`http://localhost:8080/api/videos/${id}`)
			.then(response => response.json())
			.then(setVideo);
	}
	function fetchComments() {
		fetch(`http://localhost:8080/api/videos/${id}/comments`)
			.then(response => response.json())
			.then(setComments);
	}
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
	function handleCommentSubmit(newComment) {
		return fetch(`http://localhost:8080/api/videos/${id}/comments`, {
			method: 'POST',
			body: JSON.stringify(newComment),
		}).then(fetchComments);
	}

	// gestion player
	const videoRef = useRef(null);
	function handlePlayClick() {
		videoRef.current.play();
	}
	function handlePauseClick() {
		videoRef.current.pause();
	}

	// premier render sans vidéo
	if (!video  || id != video.id) {
		return <div className="videoDetail is-loading"></div>;
	}
	// render suivants avec une vidéo renseignée dans le state
	const { title, description, file, likes, dislikes } = video;
	return (
		<div className="videoDetail">
			<button className="backButton" onClick={() => navigate('list')}>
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
			<aside className="commentList">
				{comments.length > 0 && <h2>{comments.length} commentaires</h2>}
				<CommentForm onSubmit={handleCommentSubmit} />
				{comments.map(comment => (
					<CommentRenderer comment={comment} key={comment.id} />
				))}
			</aside>
		</div>
	);
}
