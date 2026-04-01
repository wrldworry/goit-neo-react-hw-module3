import Contact from '../Contact';
import classes from './ContactList.module.css';

const ContactList = ({ contacts, deleteContact, filtered }) => {
	const hasContacts = contacts.length > 0;

	return (
		<>
			{hasContacts ? (
				<ul className={classes.contactList}>
					{contacts.map(({ id, name, number }) => (
						<li className={classes.contactItem} key={id}>
							<Contact
								id={id}
								name={name}
								phone={number}
								deleteContact={deleteContact}
							/>
						</li>
					))}
				</ul>
			) : filtered ? (
				<p className={classes.noContact}>Your contact list is empty</p>
			) : (
				<p className={classes.noContact}>
					No contacts found for your search query. Please try again.
				</p>
			)}
		</>
	);
};

export default ContactList;
