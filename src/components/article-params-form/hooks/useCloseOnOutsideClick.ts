import { useEffect } from 'react';

type UseCloseOnOutsideClick = {
	isOpen: boolean;
	onClose: () => void;
	ref: React.RefObject<HTMLDivElement>;
};

export const useCloseOnOutsideClick = ({
	isOpen,
	ref,
	onClose,
}: UseCloseOnOutsideClick) => {
	useEffect(() => {
		if (!isOpen) return;

		const handleClick = (event: MouseEvent) => {
			const { target } = event;
			if (target instanceof Node && !ref.current?.contains(target)) {
				onClose?.();
			}
		};

		window.addEventListener('mousedown', handleClick);

		return () => {
			window.removeEventListener('mousedown', handleClick);
		};
	}, [onClose, isOpen]);
};
