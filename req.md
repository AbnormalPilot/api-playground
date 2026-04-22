Activity 1: Deploy API functionality and deploy it publicly
Task: Build and Deploy a Public API Explorer
Website
Objective:
You have already tested individual APIs in Hoppscotch. Now your task is to merge all those
API functionalities into one working website using Google Antigravity as your AI coding
assistant.
Your final product must:
1. run locally on your own machine,
2. combine all required API features in one interface,
3. and be deployed publicly using Vercel.

# API URL Metho
d
What your UI
should do
1 Dog Image https://dog.ceo/api/breeds/i
mage/random
GET Show a random
dog image and
extract/display
the breed from
the image URL
2 Random Joke https://official-joke-api.ap
pspot.com/random_joke
GET Show joke setup
and punchline
3 Random User https://randomuser.me/api/ GET Show the user’s
name, photo,
email, and
country
APIs to Integrate
Student Task
Build one website with these sections
Your website should have 4 cards or tabs:
1. Dog Finder
● Button: Get Dog
● Show:
○ dog image
○ breed name parsed from URL
● Extra: add a “copy image URL” button
2. Joke Generator
● Button: Get Joke
4 jsonplaceholder https://jsonplaceholder.typicode.com/ Get posts/comments/
albums/photos
● Show:
○ setup
○ punchline
● Extra: add a “next joke” button
3. Random User Profile
● Button: Get User
● Show:
○ full name
○ profile picture
○ email
○ country
● Extra: show age or phone number too
Mandatory Technical Requirements
Frontend
Students may use:
● Next.js

Functional Requirements
The site must:
● call all 4 APIs correctly
● handle loading state
● handle error state
● display response data clearly
● use buttons/forms instead of raw URL testing
● be visually neat and usable
UI Requirements
● One homepage
● A clear title like Public API Playground
● Separate cards/sections for each API
● Responsive layout
● Good spacing and readable text
Engineering Requirements
● Code should be modular
● Use fetch()
● Use async/await
● Add comments
● Keep secrets out of codebase
These public APIs do not require secret keys in this task.