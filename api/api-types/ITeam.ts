export interface IMemberTeam {
	id: number;
	name: string;
	surname: string;
	patronymic: string;
	role: string;
	additional_info: string;
	images: IImage[];
}

export interface IVolunteer {
	id: number;
	name: string;
	surname: string;
	patronymic: string;
	role: string;
	helped_with: string;
	images: IImage[];
}

export interface IImage {
	id: number;
	image: string;
	title: string;
	ceo_image?: string;
}

export interface IEmployment {
	id: number;
	name: string;
}
