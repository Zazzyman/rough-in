# Rough-In

Lessons and a class planner for high school electrical shop teachers. It covers a three-year course. The goal is to take students from knowing nothing to being ready for a first job right after high school.

- **Lessons:** three years of ten steps each, from the first day in the shop to getting hired. Year 1 is the basics, Year 2 is bigger jobs, and Year 3 gets students ready for the trade. Each lesson has what to bring, what to show, the job for students and how to check it. There are 197, each with a short video, and most have a worksheet with an answer key. Find looks through every word in them.
- **Today:** a timed plan for each class, attendance, crews and a projector view.
- **Year:** mark what you've taught and get a dated plan for the rest of the year. Start from the beginning or partway through.
- **Sign-offs:** safety clearance and shop skills for every student.
- **Wiring bench:** twelve jobs to wire on screen. Year 1 has a receptacle, pigtails, a switch, three-ways, a GFCI and a dryer. Year 2 has a subpanel, a nine-lead motor and a start-stop station. Year 3 has a reversing starter, a transformer ground and a fire alarm loop. Turn on the power and see what happens. It can also hide a fault for students to find.
- **Mixed classes:** give a student their own year, and Today shows a lesson for them next to the class's lesson.
- **Students:** notes on each student, scores, attendance, messages home, a catch-up list of what each one missed, and certificates and a skills list to print.
- **To print:** one page has it all. A course outline to hand out, worksheets and keys, quick checks, step tests, a midterm and a final in three versions with answer sheets, a safety test and agreement, a list of what to order sized to the class, an emergency card, a weekly shop check, a tool count, a guide to how shop work is graded, a sheet for writing down an injury, a check-off sheet for your clipboard, a list of what to have ready, a weekly plan to turn in with New Jersey's career standards on it, and a plan for a substitute that keeps the shop closed.
- **For the projector:** the plan with a timer, the videos, a warm-up review from past lessons, a team game, and stations that crews switch between on a timer.
- **Calculators:** eighteen, sorted by year. Year 1: volts, amps, ohms and watts, breaker and wire size, box fill, pipe bends, pipe fill, voltage drop, and what something costs to run. Year 2: three-phase power, transformer amps, crowded or hot wire, smallest pipe, pull boxes, four-point saddles and house services. Year 3: motor circuits, wire size with every step, fault current and solar strings. Each one shows its steps.
- **Word list:** what every word means, with flashcards. Both open on the step the class is on.
- **Find:** one box that finds any lesson, student, word, calculator or paper. Press Ctrl+K, or the magnifying glass.

## For students

`student.html` has all the lessons in student form: key points, words to know, the videos, the wiring bench, flashcards, the calculators, and practice questions that show the right answer and why. Finishing the practice for a step turns on its lamp. A practice test for each year has 25 questions from all ten steps and shows what to go back over. Questions they get wrong wait on a list until they get them right. It's safe to share. It shows no class or student information, and a student's scores stay on their own device.

The worksheet keys and tests are in this repository too, so a curious student could find them. Change the numbers, or write your own questions, for anything that counts toward a grade.

The videos are short animated drawings with no sound. The words are on the screen, and you can stop after each line to talk about it. They explain the idea. They don't replace a teacher showing it in the shop.

## Your information

Classes, students and notes are saved only in the browser you use. They are not sent to GitHub or stored in this repository. Clearing the browser's data erases them, so save a backup from Setup every week or two. To use another device, restore the backup there.

On an iPhone or iPad, add the page to your home screen before you set up a class, and open it from there. Removing that icon can erase what you saved, so save a backup first.

After the first visit, the app opens without internet. The videos still need it.

Follow your school's rules on student records. The lessons, worksheets, answer keys and videos were checked in December 2026 against the 2023 National Electrical Code as New Jersey uses it (N.J.A.C. 5:23-3.16). No electrician or inspector has reviewed them. Check anything you teach against your own code book, and look for newer state rules each year. Outside New Jersey, check them against your own state's code.

## Files

- `index.html` and `app.js`: the app
- `student.html` and `student.js`: the student page
- `setup.js`: the guided set-up for a first class, and the Find box
- `records.js`: scores, attendance, certificates and the weekly plan to turn in
- `course.js`: the course outline, the midterm and final, what to order, and classes with more than one year in them
- `shop.js`: the papers for running the shop
- `bench.js`: the wiring bench, on both pages, and `bench2.js`: its Year 2 and 3 jobs
- `kit.js`: the video player, word list, calculators and drawings both pages use, and `calcs.js`: the Year 2 and 3 calculators
- `look.css`: how everything looks
- `show.js`: the opening scene and the ones that play when a step is finished
- `lessons.js`: the Year 1 lessons, and the list of videos
- `year2.js` and `year3.js`: the lessons and questions for Years 2 and 3
- `checks.js`: the practice and test questions for Year 1
- `sheets.js`, `sheets2.js` and `sheets3.js`: the worksheets and their answers
- `paper.js`: everything that prints
- `quiz.js`: the projector review, the team game and QR codes
- `stations.js`: crews switching between jobs on a timer
- `videos/` and `captions.js`: the videos, their cover pictures and the words in them
- `sw.js`, `icons/` and the two `.webmanifest` files: the home screen icons and opening without internet. After changing any file, raise the number after `?v=` in both pages and `V` in `sw.js` together, so everyone gets the new version as one set
- `make-videos/`: what makes the videos. To change one, edit the words in `script.json` and follow the notes at the top of `build.py`. It needs Python, ffmpeg and Chrome.

There is nothing to install. Keep the files together and open `index.html` in a browser. Fonts load from Google Fonts, and the pages fall back to system fonts without them.
