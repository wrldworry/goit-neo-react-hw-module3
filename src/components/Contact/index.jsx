import { FaPhone } from 'react-icons/fa6';
import { IoMdContact } from 'react-icons/io';
import classes from './Contact.module.css';

const Contact = ({ id, name, phone, deleteContact }) => {
	return (
		<div className={classes.contact} id={id}>
			<div className={classes.details}>
				<p className={classes.field}>
					<IoMdContact /> {name}
				</p>
				<p className={classes.field}>
					<FaPhone /> {phone}
				</p>
			</div>
			<button
				className={classes.btn}
				onClick={() => deleteContact(id)}
				type='button'
			>
				Delete
			</button>
		</div>
	);
};

export default Contact;
