import { Button } from "@headlessui/react";
import { UserCircleIcon, ArrowPathIcon } from "@heroicons/react/24/outline";
import { useSession, signIn } from "next-auth/react";
import Link from "next/link";

export const AuthButton = () => {
	const { data: session, status } = useSession();
	if (status === "loading") {
		return (
			<div className="text-white/75">
				<ArrowPathIcon className="size-5 animate-spin" />
			</div>
		);
	}

	if (session?.user) {
		return (
			<Link href="/account" className="text-white hover:text-white/75">
				<UserCircleIcon className="size-5" />
			</Link>
		);
	}
	return (
		<Button
			className="text-white hover:text-white/75 uppercase font-medium"
			onClick={() => signIn("google")}
		>
			Sign In
		</Button>
	);
};
