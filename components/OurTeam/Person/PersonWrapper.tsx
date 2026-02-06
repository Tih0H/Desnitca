'use client';

import React from 'react';
import PersonHG from './PersonHg/PersonHg';
import PersonSM from './PersonSmall/PersonSM';
import { IMemberTeam, IVolunteer } from '@/api/api-types/ITeam';

interface UserProps {
	user: IMemberTeam | IVolunteer;
	isMainPage: boolean;
	index: number;
	showPersonHG: boolean;
	requestFrom: string;
}

export function PersonWrapper({
	user,
	isMainPage,
	index,
	requestFrom
}: UserProps) {
	const { id, images, name, surname, role } = user;

	if (!user) return null;

	const componentMap: Record<number, JSX.Element> = {
		1: (
			<PersonHG
				id={id}
				image={images[0]}
				name={name}
				surname={surname}
				position={role}
				personBackground
				personFrame
				requestFrom={requestFrom}
			/>
		),
		2: (
			<PersonSM
				id={id}
				image={images[0]}
				name={name}
				surname={surname}
				position={role}
				personBackground
				personFrame
				isMainPage={isMainPage}
				requestFrom={requestFrom}
			/>
		)
	};

	return <>{index === 0 && isMainPage ? componentMap[1] : componentMap[2]}</>;
}
