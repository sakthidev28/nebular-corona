const replace = require('replace-in-file');
const options = {
    files: 'C:/Users/Gokulnath R/.gemini/antigravity/playground/nebular-corona/client/src/**/*.jsx',
    from: /₹\{/g,
    to: '${',
};
try {
    replace.sync(options);
    console.log('Fixed JSX variable syntax');
} catch (error) {
    console.error('Error occurred:', error);
}

const jsOptions = {
    files: 'C:/Users/Gokulnath R/.gemini/antigravity/playground/nebular-corona/client/src/**/*.js',
    from: /₹\{/g,
    to: '${',
};
try {
    replace.sync(jsOptions);
    console.log('Fixed JS variable syntax');
} catch (error) {
    console.error('Error occurred:', error);
}
