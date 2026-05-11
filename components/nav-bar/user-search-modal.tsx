"use client";

import {
	Button,
	Combobox,
	ComboboxInput,
	ComboboxOption,
	ComboboxOptions,
	Dialog,
	DialogBackdrop,
	DialogPanel,
} from "@headlessui/react";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useDeferredValue, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "../ui/modal";

type SearchUser = {
	id: string;
	name: string;
	email: string;
};

const getDisplayname = (user: SearchUser) => {
	return user.name.trim();
};

export const UserSearchModal = () => {
	const router = useRouter();
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [users, setUsers] = useState<SearchUser[]>([]);
	const deferredQuery = useDeferredValue(query);
	const latestSearchId = useRef(0);

	const ModalContent = () => {
		return (
			<Combobox value={null} onChange={handleSelect}>
				<div className=" border border-black/10 bg-black/3 p-4 m-2 rounded-2xl">
					<ComboboxInput
						autoFocus
						placeholder="Search by name or email"
						className="w-full uppercase bg-transparent outline-none placeholder:text-black/35 placeholder:tracking-[0.25em] placeholder:text-xs text-sm"
						displayValue={() => query}
						onChange={(event) => {
							setQuery(event.target.value);
						}}
					/>
				</div>
				{hasQuery ? (
					<div>
						<ComboboxOptions
							static
							className="p-3 rounded-2xl bg-black/5 text-black/50 tracking-[0.25em] text-xs uppercase"
						>
							{isLoading ? <div>Loading</div> : null}
							{!isLoading && errorMessage ? (
								<div className="text-red-500">
									{errorMessage}
								</div>
							) : null}
							{!isLoading &&
							!errorMessage &&
							users.length === 0 ? (
								<div>No Users Found</div>
							) : null}
							{users.map((user) => (
								<ComboboxOption
									key={user.id}
									value={user}
									className="p-3 rounded-2xl text-black/50"
								>
									<div>{getDisplayname(user)}</div>
									<div>{user.email}</div>
								</ComboboxOption>
							))}
						</ComboboxOptions>
					</div>
				) : null}
			</Combobox>
		);
	};

	const loadUsers = async (
		searchTerm: string,
		signal: AbortSignal,
		searchId: number,
	) => {
		//set starting status states
		setIsLoading(true);
		setErrorMessage(null);

		try {
			//send api call
			const response = await fetch(
				`/api/users/search?q=${encodeURIComponent(searchTerm)}`,
				{
					signal,
					cache: "no-store",
				},
			);

			//handle errors
			if (!response.ok) {
				throw new Error(`Search Failed: ${response.statusText}`);
			}

			//parse response
			const data = (await response.json()) as { users: SearchUser[] };
			if (latestSearchId.current === searchId) {
				setUsers(data.users);
			}
		} catch (error) {
			//ignore abort errors, as they are expected during cleanup
			if (signal.aborted) {
				return;
			}
			//set errors and empty array
			if (latestSearchId.current === searchId) {
				setUsers([]);
				setErrorMessage(
					error instanceof Error
						? error.message
						: "An unknown error occurred",
				);
			}
		} finally {
			if (!signal.aborted && latestSearchId.current === searchId) {
				setIsLoading(false);
			}
		}
	};

	useEffect(() => {
		if (!open) return;
		if (!deferredQuery.trim()) {
			setUsers([]);
			setIsLoading(false);
			setErrorMessage(null);
			return;
		}

		const abortController = new AbortController();
		const searchId = latestSearchId.current + 1;
		latestSearchId.current = searchId;

		// adding void, discards the returned promise
		void loadUsers(deferredQuery, abortController.signal, searchId);

		//cleanup function to cancel fetch requests and prevent state updates on unmounted component
		//runs when component is removed from the DOM or when deferredQuery or open changes
		return () => {
			abortController.abort();
		};
	}, [deferredQuery, open]);

	const hasQuery = query.trim().length > 0;

	const closeModal = () => {
		setOpen(false);
		setQuery("");
		setErrorMessage(null);
	};

	const handleSelect = (user: SearchUser | null) => {
		if (!user) return;
		closeModal();
		router.push(`/users/${user.id}`);
	};
	return (
		<div className="text-white hover:text-white/50">
			<Button onClick={() => setOpen(true)}>
				<MagnifyingGlassIcon className="size-5" />
			</Button>
			<Modal
				content={() => <ModalContent />}
				title="Search Users"
				open={open}
				close={closeModal}
			/>
		</div>
	);
};
