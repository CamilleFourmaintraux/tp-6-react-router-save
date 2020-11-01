import { createRef, Component } from 'react';
import { postVideo } from '../actions/videos';
import { push } from '../actions/navigation';
import { connect } from 'react-redux';

class VideoForm extends Component {
	titleInput = createRef();
	descriptionInput = createRef();
	thumbnailInput = createRef();

	handleSubmit(event) {
		event.preventDefault();
		this.props
			.dispatch(
				postVideo(
					this.titleInput.current.value,
					this.descriptionInput.current.value,
					this.thumbnailInput.current.value
				)
			)
			.then(({ id }) => this.props.dispatch(push('detail', { id })));
	}

	render() {
		return (
			<form className="videoForm" onSubmit={event => this.handleSubmit(event)}>
				<label htmlFor="title">Titre</label>
				<input required type="text" id="title" ref={this.titleInput} />
				<label htmlFor="description">Description</label>
				<textarea
					required
					id="description"
					cols="30"
					rows="10"
					ref={this.descriptionInput}
				></textarea>
				<label htmlFor="thumbnail">
					Vignette
					<small>
						&nbsp;id de l'image sur &nbsp;
						<a href="https://unsplash.com" target="_blank">
							https://unsplash.com
						</a>
					</small>
				</label>
				<input required type="text" id="thumbnail" ref={this.thumbnailInput} />
				<button type="submit" disabled={this.props.isLoading}>
					{!this.props.isLoading ? 'Envoyer' : 'Loading...'}
				</button>
			</form>
		);
	}
}
export default connect(state => ({
	isLoading: state.newVideo.isLoading,
}))(VideoForm);
