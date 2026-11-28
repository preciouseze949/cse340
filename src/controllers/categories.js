// app.get('/categories', async (req, res) => {
//     const title = 'Service Project Categories';

//     try {
//         const categories = await getAllCategories();

//         console.log('Categories:', categories);

//         res.render('categories', {
//             title,
//             categories
//         });
//     } catch (error) {
//         console.error('Error retrieving categories:', error);
//         res.status(500).send('Unable to retrieve categories.');
//     }
// });

// Import any needed model functions
// import { getAllCategories } from '../models/categories.js';
import {
    getAllCategories,
    getCategoryById
} from '../models/categories.js';
import {
    getProjectsByCategoryId
} from '../models/projects.js';

// Define any controller functions

// Export any controller functions
// export { showCategoriesPage };
// Display all categories
const showCategoriesPage = async (req, res) => {
    try {
        const categories = await getAllCategories();

        res.render('categories', {
            title: 'Service Project Categories',
            categories
        });
    } catch (error) {
        console.error('Error retrieving categories:', error);
        res.status(500).render('500', {
            title: 'Server Error'
        });
    }
};

// Display one category and its projects
const showCategoryDetailsPage = async (req, res) => {
    try {
        const id = req.params.id;

        const category = await getCategoryById(id);

        if (!category) {
            return res.status(404).render('404', {
                title: 'Category Not Found'
            });
        }

        const projects = await getProjectsByCategoryId(id);

        res.render('category', {
            title: category.category_name,
            category,
            projects
        });
    } catch (error) {
        console.error('Error retrieving category details:', error);
        res.status(500).render('500', {
            title: 'Server Error'
        });
    }
};

export {
    showCategoriesPage,
    showCategoryDetailsPage
};