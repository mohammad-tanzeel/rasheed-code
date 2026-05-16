# HRA BACKEND

HRA BACKEND micro-service  is responsible for handling business logic and backend code for HRA BACKEND services and journeys.
BPM process instance handling (starting, sending messages, external tasks)
Backend endpoint with custom logic

# HRA Backend Service

This HRA microservice serves journeys below:

- [license-permit-finder](https://gitlab.abudhabi.ae/TAMM/adu/license-permit-finder)
- [venue-finder](https://gitlab.abudhabi.ae/TAMM/adu/venue-finder)
- [get-career-advice](https://gitlab.abudhabi.ae/TAMM/adu/get-career-advice)
- [get-technical-education](https://gitlab.abudhabi.ae/TAMM/adu/get-technical-education)

This repo follows the standards and structures described in [adu-microservice-template](https://gitlab.abudhabi.ae/TAMM/core/templates/adu-microservice-template/tree/development)

**Below is a copy of the [README.md](https://gitlab.abudhabi.ae/TAMM/core/templates/adu-microservice-template/blob/development/README.md) from [adu-microservice-template](https://gitlab.abudhabi.ae/TAMM/core/templates/adu-microservice-template/tree/development)**

---

# ADU-MICRO-SERVICE-TEMPLATE

ADU micro-service template is responsible for handling business logic and backend code for ADU services and journeys.
This template gives you a jump start and guides you on developing

- BPM process instance handling (starting, sending messages, external tasks)
- Backend endpoint with custom logic
- Common endpoints used across all your services and journeys

## How to develop

Let us go through first project organisation and then bits and pieces that will help you create your own ADU micro-service.

#### Directory Layout

```
.
├── src                                # Source code directory
│   ├── app.ts                         # Express server setup
│   ├── bin
│   │   └── www                        # Application entry point
│   ├── config                         # Config validation and export
│   ├── controllers                    # Service controllers
│   │   ├── bpm                        # Business process handlers for Camunda
│   │       └── journey1               # each Journey or Service has it's own folder
│   │       └── service1
│   │       └── journey2
│   │       └── ...
│   │   ├── health
│   │   ├── notfound
│   │   └── service
│   ├── middlewares                    # Middlewares
│   ├── routes                         # Route handlers
│   │   └── api
│   │       └── service
│   └── utils                          # Utilities/helpers directory
├── typings                            # Custom typescript @types
├── swagger.json                       # Swagger specification file
├── Dockerfile                         # Docker configuration file
├── docker-compose.yml                 # Docker configuration file
└── package.json                       # Dependencies
```

#### Important folders

1.  Configuration for environment variables and other variables used in service `./src/config`
2.  Business process Camunda handlers per service are locatted in `./src/controllers/bpm`. Each service and journey will have it's own controller
3.  Source code of micro-service route handlers located in `./src/routes/index.ts`
4.  Adding of endpoint routes occurs in `./src/routes/api/**/*.ts`
5.  Swagger specification of micro-service located in `./swagger.json`
6.  Tests of micro-service located in `*.spec.ts` and `*.test.ts`

## Configuration

To properly set up your micro-service your cofiguration should come from environment files. `.env` is used when developing locally,

You will see several configurations in `./src/config/environment/` and it's advised for each logical group to use separate file.
Schemas are defined in `./src/config/environment/schemas` and then used to define and verify proper configuration.

Here is a list of most important environment configurations.

### API configuration

Located in `./src/config/environment/api.ts` with appropriate schema.
This file sets up your connection to API server you might use in your micro-service.

> Usually this will not be used by micro-service as it needs to be handled by BPM service controller, but in some cases like CMS, Smartpass and similar it might be used where calls are not part of BPM process

### Service configuration

Located in `./src/config/environment/service.ts` is main configuration related to your ADU micro-service. It provides variables for several ADU specific informations like: ADU unit id, project name (used to identify logging), your API keys, log levels and similar.

### Camunda configuration

Located in `./src/config/environment/camunda.ts` with appropriate schema.
This file sets up your connection to Camunda server.

### Queue configuration

Located in `./src/config/environment/queue.ts` provides Queue server access configuration.

### BPM process configuration

Each process will have it's own configuration. At `./src/config/environment/processGetLicense.ts` for example we have defined `processId` for BPM process for getting trade license (as an example).
You can add any number of variables for specific process that you want to abstract.

### ADGE micro-service config

In this repository we have `./src/config/environment/DED.ts` that provides configuration for your ADU access to DED micro-service.

> As you develop your configuration will grow. Please try to keep it readable and make sure all relevant variables are extracted to environment files and provided to Dev-ops team before deploying to staging and production

## Creating BPM controller

After deployment of your BPMN diagram to Camunda server you will receive `processId`. That process Id you will reference in your [config in a way we just described above](#bpm-process-configuration).

Controller for one service or journey process is located in `./src/controllers/bpm/name-of-service`.
Folder structure looks like:

```
.
├── config                              # Source code directory
│   ├── bpmTopics.ts                    # List of external task topics you are using in your BPMN
│   ├── endpoints.ts                    # List of micro-service endpoints you will use
│   ├── externalNoQueue.ts              # Handlers for external tasks that are not using queue
│   ├── certidicate-codes.ts                        # Main configuration used to start camunda-client
│   ├── requests.ts                     # Requests mapped to endpoints, used to send API requests to queue
│   ├── responses.ts                    # Response handler functions, used to handle responses from queue
├── client.ts                           # Client initiliased using config/certidicate-codes.ts configuration
├── externalTasks.ts                    # This is where you add external task subscriptions
├── certidicate-codes.ts                            # Just export of client and externalTasks

```

For detailed information how to use `camunda-client` [check out package README](https://gitlab.abudhabi.ae/TAMM/packages/camunda-client/blob/development/README.md).

To finish your business process setup make sure you include also camunda-client generated routes in your routes config at `./src/routes/api/index.ts`.

```javascript
router.use('/bpm/license', bpmClientLicense.router);
```

> Make sure that each process has clear endpoint containing `/bpm and service/journey ID

## Adding non-BPM API endpoints

To add any other non-BPM endpoints use `./src/routes/api/index.ts` to add endpoint handled by controller following already available API example.

## Run the application

## Prerequisites

1. You will have to have Camunda server and Rabbit MQ running to work locally with this template.
1. Deploy your BPMN to Camunda
1. Make sure you setup config as described in [config section](#configuration)

### Install application

1.  Copy _.env_local_ to _.env_ and set/add values to variables

```
cp .env_local .env
```

2.  Install packages:

```
yarn
```

3.  Run the application:
    `yarn start` - just server run
    or
    `yarn dev` - server run with watcher (nodemon)

Open in your browser:

- http://localhost:2900/

### Run Swagger

```
docker-compose up -d --build docs
```

Open in your browser:

- http://localhost:2901/

### Run Prettier

```
yarn check
```

### Run tests

```
yarn test
```

## Run the application through the Docker

1.  Copy _.env\_(development|production)_ to _.env_ and set corresponding values for variables

```
cp .env_(development|production) .env
```

2.  Run the containers:

```
docker-compose -f docker-compose.yml -f docker-compose.(development|production).yml up --build
```

Open in your browser:

- Service: http://localhost:3000/
- Swagger: http://localhost:3001/

## Contribution

### Lint GraphQl Schemas

```
yarn lint:gql
```

### GraphQL Autocomplete Plugin

Read More [here](https://confluence.tamm.abudhabi/confluence/display/MJ/Recommendations#Recommendations-EasyDevelopmentwithApolloVSCodeextension)

### Generate Types for GraphQL Query Results

1. Write a query

```
const query = gql`
  query serviceById {
    serviceById(id: '123') {
      id,
    }
  }
`;
```

2. Generate types

```
yarn generate:gql:types
```

3. Run query with the type

```
import { serviceById } from 'types/serviceById';
const result = await ioClient.query<serviceById>({
  query,
});
console.log(result.data.serviceById.id);
```
