# Do'a Reminder App — faizalz47_doa-reminder-app

SCTP Diploma in AI-Powered Software Engineering, BELLS Institute.
Module 8: Problem Solving for IT Professionals.

A simple web app for Muslims who wish to be reminded of Allah.
At a set time, a do'a pops up on the phone. Each do'a is shown as a
poster with Arabic, how to read it, and English translation.

## Times (default, changeable in the app)
- Morning 07:00
- Noon 12:00
- 3 pm 15:00
- 6 pm 18:00
- Before sleep 22:00

## Features
- 50 do'as: 10 each for morning, noon, 3 pm, 6 pm and before sleep
- Each slot rotates through its 10 do'as
- Changeable times, on/off per slot
- "Show a do'a now" test button, showing the do'a for the current time
- "Next [period] Doa" button to see the other do'as for that same period
- Tap a poster to flip and learn
- Ameen button, with today's count (x of 5) and a daily streak
- Favourites, saved on the device
- Healing & Sustenance: 5 posters — sickness that cannot be cured (Al-Anbiya 21:83), clear eyesight, Beri Makan Ruhmu, Prophet Muhammad's do'a for healing, and complete health (afiyah)
- Daily Hope & Rizq (8 do'as, incl. wealth do'a with counter to 7, mother, child speech, salah, difficulties): Surah Ad-Duhaa 93:4 poster, and Ya Razzaqu, Ya Fattahu, Ya Kareemu daily dhikr poster with an animated zikir beads counter (tap to count to 40, beads move as you tap, with Reset)

## Run it
Open `index.html` in a browser, or open the GitHub Pages link for this
repository. No build step and no server are needed. Settings, Ameen
records and favourites are saved in the browser on the device.

## Limit
Reminders pop up while the page is open. A closed web page cannot push
a notification to the phone on its own.

## Photo bank
The 50 poster PNGs, plus the 2 Daily Hope & Rizq posters, are the photo bank for this app, in the folders
Morning_Doas, Noon_Doas, Afternoon_3pm_Doas, Evening_6pm_Doas and
Before_Sleep_Doas. In this repo each poster is stored in
posters/<slot>/<num>.b64 as base64 text, and the app decodes it in the
browser and shows the exact poster image, with its own backdrop design
for morning, noon, 3 pm, 6 pm and before sleep. Tap a poster to flip
to the learn view, with how to read it and the English translation.
