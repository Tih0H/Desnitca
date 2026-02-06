export type ContactsType = [
	{
		id: number;
		full_name: string;
		address: string;
		notes: string;
		social_networks: [
			{
				id: number;
				name: string;
				url: string;
			}
		];
		emails: [
			{
				email: string;
			}
		];
		phone_numbers: [
			{
				phone_number: string;
			}
		];
	}
];

export interface ImageI {
	src: string;
	height: number;
	width: number;
	blurWidth: number;
	blurHeight: number;
}
export interface SocialImgT {
	alt: string;
	id: string;
	image: ImageI;
	path: string;
}

export interface Contacts {
	address: string;
	email: string;
	phone_number: string;
	social: Socials[];
}

export interface Socials {
	ok: string;
	telegram: string;
	vk: string;
	youtube: string;
	rutube: string;
}
