export default function Home() {
	return (
		<div className="relative container">
			<video playsInline autoPlay loop muted className="md:hidden">
				<source src="/static/assault-bike.mp4" type="video/mp4" />
			</video>
			<video playsInline autoPlay loop muted className="hidden md:block">
				<source src="/static/push-ups.mp4" type="video/mp4" />
			</video>
		</div>
	);
}
