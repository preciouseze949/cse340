
import db from './db.js';

const getAllProjects = async () => {
    const query = `
        SELECT
            service_project.project_id,
            service_project.organization_id,
            service_project.title,
            service_project.description,
            service_project.location,
            service_project.project_date,
            organization.name AS organization_name
        FROM service_project
        INNER JOIN organization
            ON service_project.organization_id = organization.organization_id
        ORDER BY service_project.project_date ASC;
    `;

    const result = await db.query(query);

    return result.rows;
};

// export { getAllProjects };
const getProjectsByOrganizationId = async (organizationId) => {
      const query = `
        SELECT
          project_id,
          organization_id,
          title,
          description,
          location,
          date
        FROM project
        WHERE organization_id = $1
        ORDER BY date;
      `;
      
      const queryParams = [organizationId];
      const result = await db.query(query, queryParams);

      return result.rows;
};
// Export the model functions
// export { getAllProjects, getProjectsByOrganizationId };

 // Retrieve the next upcoming service projects
const getUpcomingProjects = async (number_of_projects) => {
    const query = `
        SELECT
            service_project.project_id,
            service_project.title,
            service_project.description,
            service_project.project_date AS date,
            service_project.location,
            service_project.organization_id,
            organization.name AS organization_name
        FROM service_project
        INNER JOIN organization
            ON service_project.organization_id = organization.organization_id
        WHERE service_project.project_date >= CURRENT_DATE
        ORDER BY service_project.project_date ASC
        LIMIT $1;
    `;

    const result = await db.query(query, [number_of_projects]);
    return result.rows;
};

// Retrieve one service project by its ID
const getProjectDetails = async (id) => {
    const query = `
        SELECT
            service_project.project_id,
            service_project.title,
            service_project.description,
            service_project.project_date AS date,
            service_project.location,
            service_project.organization_id,
            organization.name AS organization_name
        FROM service_project
        INNER JOIN organization
            ON service_project.organization_id = organization.organization_id
        WHERE service_project.project_id = $1;
    `;

    const result = await db.query(query, [id]);
    return result.rows[0] || null;
};


const getProjectsByCategoryId = async (categoryId) => {
    const query = `
        SELECT
            service_project.project_id,
            service_project.title,
            service_project.description,
            service_project.project_date AS date,
            service_project.location,
            service_project.organization_id,
            organization.name AS organization_name
        FROM project_category
        INNER JOIN service_project
            ON project_category.project_id = service_project.project_id
        INNER JOIN organization
            ON service_project.organization_id = organization.organization_id
        WHERE project_category.category_id = $1
        ORDER BY service_project.project_date ASC;
    `;

    const result = await db.query(query, [categoryId]);
    return result.rows;
};


export {
    getAllProjects,
    getProjectsByOrganizationId, 
    getUpcomingProjects,
    getProjectDetails,
    getProjectsByCategoryId
};