# AngularRxjsTutos

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.5.

```bash
ANGULAR-RXJS-TUTOS
|   .editorconfig
|   .gitignore
|   env.config.ts
|   package-lock.json
|   package.json
|   README.md
|   tree.md
|   tsconfig.app.json
|   tsconfig.json
|   tsconfig.spec.json

|   app.config.ts
|   app.css
|   app.html
|   app.routes.ts
|   app.spec.ts
|   app.ts
|   
+---components
|   +---dummyjson-products
|   |       dummyjson-products.css
|   |       dummyjson-products.html
|   |       dummyjson-products.spec.ts
|   |       dummyjson-products.ts
|   |       
|   +---dummyjson-users
|   |       dummyjson-users.css
|   |       dummyjson-users.html
|   |       dummyjson-users.spec.ts
|   |       dummyjson-users.ts
|   |       
|   +---search-person
|   |       search-person.css
|   |       search-person.html
|   |       search-person.spec.ts
|   |       search-person.ts
|   |       
|   +---search-person-switch-map
|   |       search-person-switch-map.css
|   |       search-person-switch-map.html
|   |       search-person-switch-map.spec.ts
|   |       search-person-switch-map.ts
|   |       
|   +---search-users
|   |       search-users.css
|   |       search-users.html
|   |       search-users.spec.ts
|   |       search-users.ts
|   |       
|   +---search-users-http-resource
|   |       search-users-http-resource.css
|   |       search-users-http-resource.html
|   |       search-users-http-resource.spec.ts
|   |       search-users-http-resource.ts
|   |       
|   +---search-users-input
|   |       search-users-input.css
|   |       search-users-input.html
|   |       search-users-input.spec.ts
|   |       search-users-input.ts
|   |       
|   +---search-users-model
|   |       search-users-model.css
|   |       search-users-model.html
|   |       search-users-model.spec.ts
|   |       search-users-model.ts
|   |       
|   \---search-users-signal
|           search-users-signal.css
|           search-users-signal.html
|           search-users-signal.spec.ts
|           search-users-signal.ts
|           
+---models
|   |   person.model.ts
|   |   
|   \---DummyJSON
|           comments.ts
|           products.ts
|           users.ts
|           
+---pages
|   +---dummyjson
|   |       dummyjson.css
|   |       dummyjson.html
|   |       dummyjson.spec.ts
|   |       dummyjson.ts
|   |       
|   \---home
|           home.css
|           home.html
|           home.spec.ts
|           home.ts
|           
\---services
        dummy-json.service.spec.ts
        dummy-json.service.ts
        person.service-json.ts.spec.ts
        person.service-json.ts.ts
        person.service.ts.spec.ts
        person.service.ts.ts
        user.service-json.ts.spec.ts
        user.service-json.ts.ts
        user.service-search.spec.ts
        user.service-search.ts
        
```
## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
