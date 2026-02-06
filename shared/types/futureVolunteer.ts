export type SelectOptions = {
	value: number;
	label: string;
};

export type FutureVolunteer = {
	last_name?: string;
	first_name?: string;
	patronymic?: string;
	phone?: string;
	email?: string;
	employment_id?: SelectOptions;
	captcha: string;
};

type FormFields =
	| 'last_name'
	| 'first_name'
	| 'patronymic'
	| 'phone'
	| 'email'
	| 'employment_id'
	| 'captcha';

export type FormItem = {
	label: {
		style: string;
		text?: string;
		span: string;
	};
	input: {
		style: string;
		type: string;
		register?: FormFields | undefined;
		patternValue: RegExp;
		required?: string;
		message: string;
		placeholder?: string;
	};
};
