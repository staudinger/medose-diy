import { Button } from "@headlessui/react";
import { PlusIcon, ArrowLongRightIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { Modal } from "../ui/modal";
import Link from "next/link";

export const CreateModal = () => {
	const [open, setOpen] = useState(false);

	const createItems = [
		{
			name: "Plan",
			href: "/plans/create",
		},
		{
			name: "Workout",
			href: "/workouts/create",
		},
		{
			name: "Exercise",
			href: "/exercises/create",
		},
	];

	const ModalContent = () => {
		return (
			<>
				{createItems.map((item) => (
					<div key={item.name}>
						<Button className="text-black tracking-[0.25em] uppercase hover:text-black/75 font-semibold p-2">
							<Link
								href={item.href}
								className="flex items-center"
							>
								{item.name}
								<ArrowLongRightIcon className="size-5 inline" />
							</Link>
						</Button>
					</div>
				))}
			</>
		);
	};
	return (
		<div>
			<Button
				onClick={() => setOpen(true)}
				className="text-white hover:text-white/75"
			>
				<PlusIcon className="size-5" />
			</Button>

			<Modal
				content={() => <ModalContent />}
				title="Create"
				open={open}
				close={() => setOpen(false)}
			/>
		</div>
	);
};
