# Rough-In

Lessons and a class planner for high school electrical shop teachers. The goal is to take students from knowing nothing to being ready for a first job as a helper.

- **Lessons:** ten steps, from the first day in the shop to getting hired. Each lesson has what to bring, what to show, the job for students and how to check it. Forty have a short video, and most have a worksheet with an answer key.
- **Today:** a timed plan for each class, attendance, crews and a projector view.
- **Year:** mark what you've taught and get a dated plan for the rest of the year. Start from the beginning or partway through.
- **Sign-offs:** safety clearance and shop skills for every student.
- **Students:** notes on each student, messages home, a catch-up list of what each one missed, and a skills list to print for job applications.
- **To print:** worksheets and keys, quick checks and step tests in three versions, a safety test and agreement, a check-off sheet for your clipboard, a list of what to have ready, and a plan for a substitute that keeps the shop closed.
- **For the projector:** a warm-up review from past lessons and a team game.

## For students

`student.html` has all the lessons in student form: key points, words to know, the videos, and practice questions that show the right answer and why. It's safe to share. It shows no class or student information, and a student's scores stay on their own device.

The worksheet keys and tests are in this repository too, so a curious student could find them. Change the numbers, or write your own questions, for anything that counts toward a grade.

The videos are animated drawings with a computer voice and captions. They explain the idea. They don't replace a teacher showing it in the shop.

## Your information

Classes, students and notes are saved only in the browser you use. They are not sent to GitHub or stored in this repository. Clearing the browser's data erases them, so save a backup from Setup every week or two. To use another device, restore the backup there.

On an iPhone or iPad, add the page to your home screen before you set up a class, and open it from there.

Follow your school's rules on student records. The lessons, worksheets, answer keys and videos were checked in December 2026 against the 2023 National Electrical Code as New Jersey uses it (N.J.A.C. 5:23-3.16). No electrician or inspector has reviewed them. Check anything you teach against your own code book, and look for newer state rules each year. Outside New Jersey, check them against your own state's code.

## Files

- `index.html`: the app
- `student.html`: the student page
- `lessons.js`: all the lessons
- `checks.js`: the practice and test questions
- `sheets.js`: the worksheets and their answers
- `paper.js`: everything that prints
- `quiz.js`: the projector review, the team game and QR codes
- `videos/`: the videos and their cover pictures
- `make-videos/`: what makes the videos. To change one, edit the words in `script.json` and follow the notes at the top of `build.py`. It needs Windows, Python, ffmpeg and Chrome.

There is nothing to install. Keep the files together and open `index.html` in a browser. Fonts load from Google Fonts, and the pages fall back to system fonts without them.
