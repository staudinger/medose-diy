"use client";

import Link from "next/link";
import { Logo } from "../ui/logo";
import { UserSearchModal } from "./user-search-modal";
import { CreateModal } from "./create-modal";
import { AuthButton } from "./auth-button";

const NavItems = () => {
	return (
		<div className="flex gap-4 text-xs tracking-widest font-semibold">
			<Link
				href="/plans"
				className="items-center flex hover:text-white/75"
			>
				PLANS
			</Link>
			<UserSearchModal />
			<CreateModal />
			<AuthButton />
		</div>
	);
};

export const NavBar = () => {
	return (
		<div className="flex w-full fixed bottom-0 inset-x-0 z-20 text-white p-1 justify-center ">
			<div className="w-full md:w-3/4 bg-transparent backdrop-blur-md rounded-xl p-3 flex justify-between">
				<Link href="/">
					<Logo />
				</Link>
				<NavItems />
			</div>
		</div>
	);
};
