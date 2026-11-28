// app.get('/projects', async (req, res) => {
//     const title = 'Service Projects';

//     try {
//         const projects = await getAllProjects();

//         console.log('Service Projects:', projects);

//         res.render('projects', {
//             title,
//             projects
//         });
//     } catch (error) {
//         console.error('Error retrieving service projects:', error);
//         res.status(500).send('Unable to retrieve service projects.');
//     }
// });
// Import any needed model functions
import { getAllProjects } from '../models/projects.js';
import { getCategoriesByProjectId } from '../models/categories.js';

// Define any controller functions
const showProjectsPage = async (req, res) => {
    const projects = await getAllProjects();
    const title = 'Service Projects';

    res.render('projects', { title, projects });
};  

// Display one project's details page

const showProjectDetailsPage = async (req, res) => {
    try {
        const id = req.params.id;

        const project = await getProjectDetails(id);

        if (!project) {
            return res.status(404).render('404', {
                title: 'Project Not Found'
            });
        }

        const categories = await getCategoriesByProjectId(id);

        res.render('project', {
            title: project.title,
            project,
            categories
        });

    } catch (error) {
        console.error('Error retrieving project details:', error);

        res.status(500).render('500', {
            title: 'Server Error'
        });
    }
};


export {
    showProjectsPage,
    showProjectDetailsPage
};
