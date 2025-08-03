const path = require('path'); // Importing the path module to handle file paths in a cross-platform way.
// This module is used to resolve the output path correctly regardless of the operating system.
// It is a built-in Node.js module, so no additional installation is required.



module.exports={ // Exporting the configuration object for webpack.
    entry: './src/index.js', // Entry point for the application, webpack will start bundling from here.
    output:{ //generate file as the result of the build and pass to directory where the file will be saved
   
        filename: 'bundle.js', // Name of the output file.
        path: path.resolve(__dirname,'./dist') // Directory where the output file will be placed.
        // __dirname is a Node.js global variable that gives the directory name of the current module.
        // path.resolve() is used to create an absolute path to the 'dist' directory.
    },

   mode:'none', // Set the mode to 'none' for development, can be 'development' or 'production'.
};