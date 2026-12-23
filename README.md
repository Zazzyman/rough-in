# Rough-In

Lessons and a class planner for high school electrical shop teachers. The goal is to take students from knowing nothing to being ready for a first job as a helper.

- **Lessons:** ten steps, from the first day in the shop to getting hired. Each lesson has what to bring, what to show, the job for students and how to check it. Many have a short video.
- **Today:** a timed plan for each class, attendance, crews and a projector view.
- **Year:** mark what you've taught and get a dated plan for the rest of the year. Start from the beginning or partway through.
- **Sign-offs:** safety clearance and shop skills for every student.
- **Students:** notes on each student and messages home.

## For students

`watch.html` has only the videos, key points and words to know. It's safe to share: it shows no class or student information.

The videos are animated drawings with a computer voice and captions. They explain the idea. They don't replace a teacher showing it in the shop.

## Your information

Classes, students and notes are saved only in the browser you use. They are not sent to GitHub or stored in this repository. Clearing the browser's data erases them, so save a backup from Setup every week or two. To use another device, restore the backup there.

On an iPhone or iPad, add the page to your home screen before you set up a class, and open it from there.

Follow your school's rules on student records. Check lessons and videos against your local code before you teach them.

## Files

- `index.html`: the app
- `lessons.js`: all the lessons
- `watch.html`: the student page
- `videos/`: the videos and their cover pictures
- `make-videos/`: what makes the videos. To change one, edit the words in `script.json` and follow the notes at the top of `build.py`. It needs Windows, Python, ffmpeg and Chrome.

There is nothing to install. Keep the files together and open `index.html` in a browser. Fonts load from Google Fonts, and the pages fall back to system fonts without them.
