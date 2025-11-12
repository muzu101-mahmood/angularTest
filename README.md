# dashboard

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.2.16.

## Environment Configuration

This application uses environment-specific configuration to handle API URLs:

- In development mode, API calls use relative URLs that work with the Angular dev server proxy
- In production mode, API calls use absolute URLs to the production API endpoints

The environment files are located in `src/environments/`:
- `environment.ts` - Development environment settings
- `environment.prod.ts` - Production environment settings

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

The development server uses the proxy configuration in `proxy.conf.json` to redirect API calls to the appropriate backend server.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

For production builds, the environment.prod.ts file will be used, which contains the production API URLs. No proxy configuration is needed in production as the application will use absolute URLs for API calls.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
