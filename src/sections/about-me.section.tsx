import { SectionTitle } from '../components/section-title.component';

const timeline = [
	{
		title: 'Experience',
		items: [
			{
				title: 'Full Stack Developer',
				place: 'Freelance',
				timePeriod: '2025 - Present',
				description: (
					<ul>
						<li>
							Designed and built full-stack web applications using the{' '}
							<strong>MERN stack</strong> (MongoDB, Express.js, React, Node.js) for
							personal and freelance projects.
						</li>
						<li>
							Developed RESTful APIs and integrated third-party services to create
							scalable and maintainable solutions.
						</li>
						<li>
							Crafted responsive, user-friendly interfaces with a focus on
							performance and usability.
						</li>
						<li>
							Applied version control (Git/GitHub) and collaborative development
							practices to simulate professional workflows.
						</li>
						<li>
							Continuously upskilled in modern web technologies through hands-on
							projects and self-directed learning.
						</li>
					</ul>
				),
			},
		],
	},
	{
		title: 'Certification',
		items: [
			{
				title: 'Full Stack Developer',
				place: 'PLP Academy',
				timePeriod: '2025',
				description: (
					<ul>
						<li>
							Earned a certification in Full Stack Development with a focus on
							the <strong>MERN stack</strong>.
						</li>
						<li>
							Acquired comprehensive skills in database design, backend and
							frontend development, and modern web development practices.
						</li>
						<li>
							Applied practical knowledge through projects encompassing
							full-stack applications.
						</li>
					</ul>
				),
			},
		],
	},
	{
		title: 'Education',
		items: [
			{
				title: 'Software Development',
				place: 'Self-taught & Online Courses',
				timePeriod: '2025 – Present',
				description: (
					<ul>
						<li>CS50: Introduction to Computer Science, Harvard University</li>
					</ul>
				),
			},
		],
	},
];

export const AboutMe = () => {
	return (
		<section
			className='about-me container'
			id='about-me'
		>
			<div>
				<SectionTitle
					title='About'
					subTitle='ME'
				/>
			</div>
			<div>
				<div className='intro'>
					<p style={{ marginTop: '20px' }}>
						👋 Hey, I'm Vincent Otieno, a Full Stack Developer.
					</p>
					<p>
						I specialize in the <strong>MERN stack</strong> (MongoDB, Express.js, React, Node.js),
						building web applications that are fast, scalable and user-friendly.
					</p>
					<p>
						With a strong foundation in modern web technologies, I create full-stack solutions
						that deliver seamless user experiences and robust backend functionality.
					</p>
				</div>
				<div>
					{timeline.map(({ items, title }, idx) => (
						<div
							className='timeline'
							key={idx}
						>
							<h1>{title}</h1>
							{items.map(({ title, place, timePeriod, description }, idx) => (
								<div
									className='timeline-list'
									key={idx}
								>
									<div className='timeline-item'>
										<p className='designation'>{title}</p>
										<p className='place'>
											{place} | {timePeriod}
										</p>
										<div className='timeline-description'>{description}</div>
									</div>
								</div>
							))}
						</div>
					))}
				</div>
			</div>
		</section>
	);
};
