import type { PropsWithChildren, ReactElement } from "react";
import React from "react";

type Props = PropsWithChildren & {
	id: string;
	label: string;
};
const Field = ({ children, id, label }: Props): ReactElement => {
	return (
		<div className="flex flex-col p-1">
			<label htmlFor={id}>{label}</label>
			{children}
		</div>
	);
};

export default Field;
