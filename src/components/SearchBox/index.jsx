import { useId } from 'react';
import classes from './SearchBox.module.css';

const SearchBox = ({ value, handleChange }) => {
	const searchBoxId = useId();

	return (
		<div className={classes.searchCard}>
			<label htmlFor={searchBoxId}>Find contacts by name</label>
			<input
				id={searchBoxId}
				className={classes.searchInput}
				type='search'
				value={value}
				onChange={event => {
					const newValue = event.target.value.trim().toLowerCase();
					handleChange(newValue);
				}}
			/>
		</div>
	);
};

export default SearchBox;
