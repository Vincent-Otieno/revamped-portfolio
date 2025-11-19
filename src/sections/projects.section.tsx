import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { SectionTitle } from '../components/section-title.component';

const projects = [
	{
		title: 'MatPay Platform',
		description:
			'A revolutionary payment system seeking to change the payments in the matatu industry and transport sector. Features secure digital transactions, real-time payment tracking, and seamless integration for drivers, passengers, and operators.',
		technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Payment APIs', 'JWT'],
		github: '#',
		live: '#',
		inProgress: true,
		isPrivate: true,
	},
	{
		title: 'Task Management System',
		description:
			'A collaborative task management tool with drag-and-drop functionality, team workspaces, real-time updates, and deadline notifications.',
		technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Material-UI'],
		github: 'https://github.com/Vincent-Otieno',
		live: '#',
	},
	{
		title: 'Blog Platform',
		description:
			'A modern blogging platform with markdown support, user authentication, comment system, and admin dashboard for content management.',
		technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'TailwindCSS'],
		github: 'https://github.com/Vincent-Otieno',
		live: '#',
	},
];

export const Projects = () => {
	return (
		<section
			className='projects'
			id='projects'
		>
			<div>
				<SectionTitle
					title='My'
					subTitle='PROJECTS'
				/>
			</div>
			<div className='projects-content'>
				<div className='projects-grid'>
					{projects.map((project, index) => (
						<div
							className='project-card'
							key={index}
						>
							<div className='project-header'>
								<h3 className='project-title'>{project.title}</h3>
								{project.inProgress && (
									<span className='in-progress-badge'>Currently Working On</span>
								)}
							</div>
							<p className='project-description'>{project.description}</p>
							<div className='project-tech'>
								{project.technologies.map((tech, idx) => (
									<span
										key={idx}
										className='tech-tag'
									>
										{tech}
									</span>
								))}
							</div>
							<div className='project-links'>
								{project.isPrivate ? (
									<span className='project-link private'>
										<FaGithub /> Private Repository
									</span>
								) : (
									<a
										href={project.github}
										target='_blank'
										rel='noopener noreferrer'
										className='project-link'
										aria-label='GitHub Repository'
									>
										<FaGithub /> Code
									</a>
								)}
								{project.live !== '#' && (
									<a
										href={project.live}
										target='_blank'
										rel='noopener noreferrer'
										className='project-link'
										aria-label='Live Demo'
									>
										<FaExternalLinkAlt /> Live Demo
									</a>
								)}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};
