import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { nanoid } from 'nanoid';
import classes from './ContactForm.module.css';

const numberValidateRegExp = /^[\d+\-()]{1,10}$/g;

const validationSchema = Yup.object().shape({
	name: Yup.string()
		.min(3, 'Name must be at least 3 characters long')
		.max(50, 'Name cannot exceed 50 characters')
		.required('Please enter a name'),
	number: Yup.string()
		.min(3, 'Phone number must be at least 3 characters long')
		.matches(numberValidateRegExp, 'Please enter a valid phone number')
		.required('Please enter a phone number'),
});

const ContactForm = ({ createContact }) => {
	const handleSubmit = (values, actions) => {
		const contact = {
			...values,
			id: nanoid(),
		};
		createContact(contact);
		actions.resetForm();
	};

	return (
		<Formik
			initialValues={{ name: '', number: '' }}
			onSubmit={handleSubmit}
			validationSchema={validationSchema}
		>
			<div className={classes.wrapper}>
				<Form className={classes.form}>
					<label className={classes.field}>
						<span className={classes.tag}>Name</span>
						<Field className={classes.input} type='text' name='name' />
						<ErrorMessage
							className={classes.error}
							name='name'
							component='span'
						/>
					</label>
					<label className={classes.field}>
						<span className={classes.tag}>Number</span>
						<Field
							className={classes.input}
							type='tel'
							name='number'
							maxLength='10'
						/>
						<ErrorMessage
							className={classes.error}
							name='number'
							component='span'
						/>
					</label>
					<button className={classes.btn} type='submit'>
						Add contact
					</button>
				</Form>
			</div>
		</Formik>
	);
};

export default ContactForm;
