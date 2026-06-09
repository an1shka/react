import Header from './components/Header';
import ProfileCard from './components/ProfileCard';
import SkillCard from './components/SkillCard';
import ProjectCard from './components/ProjectCard';
import Footer from './components/Footer';

function App() {
    const skills = [
        'HTML',
        'CSS',
        'JavaScript'
    ];

    const projects = [
        {
            title: 'Интернет-магазин',
            description: 'Сайт для продажи товаров',
            technology: 'React',
            isFinished: true
        },
        {
            title: 'Калькулятор',
            description: 'Простой калькулятор',
            technology: 'JavaScript',
            isFinished: false
        },
        {
            title: 'Портфолио',
            description: 'Личный сайт',
            technology: 'React + CSS',
            isFinished: true
        }
    ];

    return (
        <div className="container">
            <Header />

            <ProfileCard
                name="Алишер"
                age={17}
                direction="Frontend Developer"
                city="Алматы"
            />

            <h2>Навыки</h2>

            {skills.map((skill, index) => (
                <SkillCard
                    key={index}
                    skill={skill}
                    level="Средний"
                />
            ))}

            <h2>Проекты</h2>

            {projects.map((project, index) => (
                <ProjectCard
                    key={index}
                    title={project.title}
                    description={project.description}
                    technology={project.technology}
                    isFinished={project.isFinished}
                />
            ))}

            <Footer />
        </div>
    );
}

export default App;