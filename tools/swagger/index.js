

const glob = require('glob');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerAutogen = require('swagger-autogen')();
const fs = require('fs');
const path = require('path');

const { getSwaggerTemplate } = require('./template/getSwaggerTemplate');
const swaggerDefinition = getSwaggerTemplate();
const generateSwaggerUsingSwaggerJsDoc = () => {
  const endpointsFiles = glob.sync('dist/routes/api/uep/**/*.js');
  const outputFile = './swagger.json';
  const options = {
    swaggerDefinition,
    apis: ['dist/routes/health/*.js'].concat(endpointsFiles), // your route files
  };
  
  const swaggerSpec = swaggerJsdoc(options);
  console.log(swaggerSpec)
  try {
    console.log('Writing to:', path.resolve(outputFile));
    fs.writeFileSync(outputFile, JSON.stringify(swaggerSpec, null, 2));
    console.log('✅ Swagger spec saved successfully to swagger.json');
  } catch (error) {
    console.error('❌ Failed to save Swagger spec:', error.message);
    process.exit(1); // Optional: exit with error code
  }
  
  console.log('✅ Swagger spec saved to swagger.json');
}

  const generateSwaggerUsingSwaggerAutogen = () =>{
    const outputFile = '../swagger.json';
    const endpointsFiles = glob.sync('./dist/routes/api/uep/**/*.js');
    swaggerAutogen(outputFile, ['./dist/routes/api/index.js'].concat(...endpointsFiles), swaggerDefinition);
    
  }
  generateSwaggerUsingSwaggerJsDoc();