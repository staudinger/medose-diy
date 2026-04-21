"use client";

import Link from "next/link";
import { Logo } from "../ui/logo";
import { UserSearchModal } from "./user-search-modal";

const NavItems = () => {
	return (
		<div className="flex gap-4 text-sm tracking-widest font-semibold">
			<Link href="/plans">PLANS</Link>
			<UserSearchModal />
		</div>
	);
};

export const NavBar = () => {
	return (
		<div className="flex w-full fixed bottom-0 inset-x-0 z-20 text-white p-1 justify-center ">
			<div className="md:w-3/4 bg-transparent backdrop-blur-md rounded-xl p-3 flex justify-between">
				<Link href="/">
					<Logo />
				</Link>
				<NavItems />
			</div>
		</div>
	);
};
