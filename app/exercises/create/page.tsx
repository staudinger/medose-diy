"use client";

import { PageHeader } from "@/components/ui/page-header";
import { useRouter } from "next/navigation";
import { Input, Label, Field, Button } from "@headlessui/react";
import { useState } from "react";

const getInputClass = (hasError: boolean) => {
	return `${
		hasError
			? "border-red-400 focus:border-red-300"
			: "border-white/10 focus:border-white/25"
	}`;
};

export default function CreateExercisePage() {
	const [type, setType] = useState("");
	const [isSaving, setIsSaving] = useState(false);
	const [name, setName] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [fieldErrors, setFieldErrors] = useState<Record<string, true>>({});
	const router = useRouter();
	const types = ["Gymnastics", "Weightlifting", "Monostructural"];

	const clearFieldError = (fieldKey: string) => {
		setFieldErrors((prev: Record<string, true>) => {
			//if field error doesn't exist, return same state
			if (!prev[fieldKey]) return prev;
			//create shallow copy of state as to not mutate original state error
			const next = { ...prev };
			delete next[fieldKey];
			return next;
		});
	};

	const handleCreate = async () => {
		if (!name.trim()) {
			setError("Name is required");
			return;
		}
		setIsSaving(true);
		setError(null);
		try {
			// Simulate API call
			const res: Response = await new Promise((resolve) =>
				setTimeout(resolve, 1000),
			);

			if (!res.ok) {
				const data = (await res.json()) as { error?: string };
				throw new Error(data.error || "Failed to create exercise");
			}
			router.back();
		} catch (err: any) {
			setError(
				err
					? err.message
					: "Failed to save exercise. Please try again.",
			);
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<div className="container max-w-3xl">
			<PageHeader title="Create Exercise" />;
			<div className="flex gap-4 flex-wrap">
				<Field className="w-full">
					<Label className="text-xs tracking-widest font-semibold uppercase font-medium text-white/50">
						Name
					</Label>
					<Input
						name="full_name"
						placeholder="Exercise Name"
						type="text"
						value={name}
						onChange={(e) => setName(e.target.value)}
						className=" placeholder:tracking-widest placeholder:text-xs w-full mt-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-white/25"
					/>
				</Field>
				<Field className="flex gap-4 flex-wrap">
					<Label className="text-xs tracking-widest font-semibold uppercase font-medium text-white/50 w-full">
						Type
					</Label>
					{types.map((value, index) => (
						<div key={index} className="md:w-auto w-full">
							<Button
								onClick={() => {
									setType(value);
								}}
								className={` cursor-pointer rounded-2xl border text-xs px-4 py-2 text-white font-semibold tracking-widest uppercase transition ${
									type === value
										? "text-white"
										: "text-white/50 border-white/50 hover:text-white"
								}`}
							>
								{value}
							</Button>
						</div>
					))}
				</Field>
			</div>
			<div className="my-8 w-full flex justify-end pr-8">
				<Button
					onClick={handleCreate}
					disabled={isSaving}
					className="cursor-pointer text-white text-xs tracking-widest uppercase font-semibold hover:text-white/75 transition"
				>
					{isSaving ? "Creating..." : "Create"}
				</Button>
			</div>
		</div>
	);
}
