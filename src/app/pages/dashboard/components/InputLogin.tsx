interface IInputLoginProps {
	label: string;
	value: string;
	type?: string;
	onChange: (newValue: string) => void;
	onPressEnter?: () => void;
	ref?: React.RefObject<HTMLInputElement | null> // Não funciona mais o `forwardRef`. Dica de comentário do vídeo [1]. 
}

export const InputLogin: React.FC<IInputLoginProps> = (props) => {
	return (
		<label>
			<span> {props.label} </span>
			<input
				value={props.value}
				type={props.type}
				ref={props.ref}
				onChange={e => props.onChange(e.target.value)}
				onKeyDown={e => e.key === 'Enter' ? 
					props.onPressEnter && props.onPressEnter() : undefined} 
			/> {/*Truque: se `onPressEnter` for `undefined` não executa a função*/}
		</label>
	);
}

// [1] https://www.youtube.com/watch?v=RT2_zt7q2_4