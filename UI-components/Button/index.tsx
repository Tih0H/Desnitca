'use client';
import Image from 'next/image';
import Link, { LinkProps } from 'next/link';

interface ButtonProps extends LinkProps {
	text?: string;
	characters?: string;
	classStyleName: string;
}

const Button = ({
	text,
	characters,
	classStyleName,
	...props
}: ButtonProps) => {
	if (characters) {
		return (
			<Link className={classStyleName} {...props}>
				{text}
				<Image src={characters} alt="иконка" />
			</Link>
		);
	}
	return (
		<Link className={classStyleName} {...props}>
			{text}
		</Link>
	);
};

export default Button;
