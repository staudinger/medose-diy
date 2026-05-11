"use client";
import { Button } from "@headlessui/react";
import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function AccountPage() {
	const { data: session } = useSession();

	if (!session?.user) {
		return (
			<div className="text-white">
				You must be signed in to view this page.
			</div>
		);
	}
	return (
		<div className="container max-w-3xl">
			<div className="flex justify-between">
				<div className="text-white/50 tracking-widest text-xs font-semibold uppercase">
					Account
				</div>
				<Button
					onClick={() => signOut()}
					className="text-white tracking-widest text-xs uppercase hover:text-white/75"
				>
					Sign Out
				</Button>
			</div>
			<div className="flex flex-wrap gap-24">
				<div className="text-white text-3xl w-full">
					{session.user.name}
				</div>
				<div className="flex flex-wrap gap-4">
					<div className="w-full">
						<Link
							className="text-white tracking-widest uppercase font-semibold hover:text-white/75 flex items-center text-sm"
							href="/activities"
						>
							Activities
							<ArrowLongRightIcon className="size-5 inline" />
						</Link>
					</div>
					<div className="w-full">
						<Link
							className="text-white tracking-widest uppercase font-semibold hover:text-white/75 flex items-center text-sm"
							href="/exercises"
						>
							Exercises
							<ArrowLongRightIcon className="size-5 inline" />
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
