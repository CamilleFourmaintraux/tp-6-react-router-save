import { useState } from 'react';

export default function CommentForm({ onSubmit }) {
	// gestion de la valeur saisie
	const [content, setContent] = useState('');
	function handleInputChange(event) {
		event.preventDefault();
		setContent(event.target.value.replace(/angular/i, 'React'));
	}

	// gestion du submit
	const [isLoading, setIsLoading] = useState(false);
	function handleSubmit(event) {
		event.preventDefault();
		setIsLoading(true);
		const newComment = { content };
		onSubmit(newComment).then(() => {
			setIsLoading(false);
			setContent('');
		});
	}

	return (
		<form className="commentForm" onSubmit={handleSubmit}>
			<textarea
				value={content}
				onChange={handleInputChange}
				name="content"
				rows="2"
				disabled={isLoading}
				placeholder="Ajouter un commentaire public"
			/>
			<button type="submit" disabled={isLoading || content.length <= 2}>
				{!isLoading ? 'Envoyer' : 'Envoi en cours...'}
			</button>
		</form>
	);
}
