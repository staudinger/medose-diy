import { Dialog, DialogBackdrop, DialogPanel, Button } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";

export const Modal = ({
	title,
	content,
	close,
	open,
}: {
	title: string;
	content: () => React.ReactNode;
	open: boolean;
	close: () => void;
}) => {
	return (
		<>
			<Dialog open={open} onClose={close} className="z-30">
				<DialogBackdrop className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
				{/* fixed positioning keeps element relative to viewport not container */}
				<div className="fixed inset-0 flex justify-center items-center">
					<DialogPanel className="bg-white text-black rounded-2xl p-4 min-w-sm ">
						<div className="flex justify-between text-xs tracking-[0.25em] text-black/50 font-semibold uppercase ">
							<div>{title}</div>
							<Button
								onClick={close}
								className="text-black hover:text-black/75"
							>
								<XMarkIcon className="size-5" />
							</Button>
						</div>
						{content()}
					</DialogPanel>
				</div>
			</Dialog>
		</>
	);
};
