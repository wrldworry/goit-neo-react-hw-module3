import { useState, useEffect } from 'react';
import './App.css';
import ContactList from './components/ContactList';
import SearchBox from './components/SearchBox';
import ContactForm from './components/ContactForm';

const App = () => {
	const [contacts, setContacts] = useState(() => {
		const savedContacts = localStorage.getItem('contactData') ?? '[]';
		return JSON.parse(savedContacts);
	});

	const [searchQuery, setQuery] = useState('');
	const [debouncedQuery, setDebouncedQuery] = useState('');

	useEffect(() => {
		localStorage.setItem('contactData', JSON.stringify(contacts));
	}, [contacts]);

	useEffect(() => {
		const timeout = setTimeout(() => {
			setDebouncedQuery(searchQuery);
		}, 500);

		return () => clearTimeout(timeout);
	}, [searchQuery]);

	const createContact = contact => {
		setContacts(prevContacts => [...prevContacts, contact]);
	};

	const deleteContact = id => {
		setContacts(prev => prev.filter(contact => contact.id !== id));
	};

	const searchResults = contacts.filter(contact =>
		contact.name.toLowerCase().includes(debouncedQuery.toLowerCase()),
	);

	return (
		<div className='main'>
			<h1 className='title'>Phonebook</h1>
			<ContactForm createContact={createContact} />
			<SearchBox value={searchQuery} handleChange={setQuery} />
			<ContactList contacts={searchResults} deleteContact={deleteContact} />
		</div>
	);
};

export default App;
