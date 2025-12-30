## Plugin Configuration

### plugin.json

This file contains the core metadata for Seizo plugin:

- **pluginUid**: Unique identifier for the plugin (e.g., "testing-plugin")
- **pluginName**: Display name of the plugin
- **pluginVersion**: Semantic version number (e.g., "1.0.0")
- **pluginStatus**: Current status of the plugin ("installed", "disabled", etc.)
- **pluginSource**: Source type of the plugin ("local", "remote", "private")
- **pluginRemotePath**: URL or path to remote plugin source (empty for local plugins)

### pluginConfig.json

This file contains the detailed configuration and functionality definition for your Seizo plugin:

- **pluginUid**: Must match the UID in plugin.json
- **pluginName**: Must match the name in plugin.json
- **pluginVersion**: Semantic version number, must match plugin.json
- **pluginRequireVersionAtLeast**: Minimum astro version required (e.g., "4.0.0")
- **pluginNpmPackageDep**: Array of npm packages required as dependencies (null if none)
- **pluginNpmPackageDevDep**: Array of npm packages required for dev dependencies (null if none)
- **pluginPage**: Array of custom pages added by the plugin (null if none)
  - Each page includes: pageName, pageTitle, pageDescription, pageLayout, pageImage, and component data
- **pluginAddAvailableComp**: Adds new components and layouts to Seizo (null if none)
  - Contains: layouts array and components array with widget configurations
- **pluginActivate**: Configuration shown when activating the plugin
  - **title**: Display title for activation screen
  - **description**: Description text shown to users
  - **widget**: Array of form widgets for configuration
  - **schemaName**: Name of validation schema (null if not used)
  - **initFuncName**: Initialization function name (null if not used)
  - **submitFuncName**: Submit handler function name (null if not used)
- **pluginTabs**: Array of additional configuration tabs
  - Each tab includes: tabName, title, description, widgets, and function names
- **renamedComponentFiles**: Array of component file renames (oldName/newName pairs), you can ignore, leave it as empty array
- **renamedLayoutFiles**: Array of layout file renames (oldName/newName pairs), you can ignore, leave it as empty array

This file is required and defines the full behavior and integration of your plugin with Seizo.

### assets

This folder contains all the images you want to copy to the assets folder in the user's project directory

### components

This folder contains all components that can be used inside the pages and the pluginPage. You can add widgets allowing users to edit your components here.

### dist/main.es.js

This is the final build file that contains all your function and form schemas. Please make sure not to delete it

### layouts

This contains all your layout files. When installing the plugin, all layouts will be copied to the user's project directory.

### pages

This directory contains all pages that will be copied to the user's project directory. It is recommended for inserting page files such as .json.ts.

### public 

This directory contains all the assets that will be copied to the user's project directory.

### src/main.ts

This file contain all your functions and form schema.

### subComponents

Here is all the sub components supporting the components in components folder 