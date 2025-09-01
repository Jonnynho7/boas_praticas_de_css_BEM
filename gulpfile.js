const gulp = require('gulp')
const sass = require('gulp-sass')(require('sass'))
const watch = require('gulp')

function compilaSass(){
    return gulp.src('styles/main.scss')
    .pipe(sass(
        {outputStyle: 'compressed'}).on('error', sass.logError))
    .pipe(gulp.dest('styles/'))
}

exports.compilaSass = compilaSass,
exports.watch = function(){
    gulp.watch('styles/main.scss', gulp.series(compilaSass))
}