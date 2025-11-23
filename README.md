# Summative Lab: React Portfolio Platform

As freelance developer, designer, or a creative agency needs a modern, responsive, and easily maintainable web presence to showcase their work. They require an online platform that not only displays their past projects but also allows them to dynamically update their portfolio as new work is completed. This platform must provide a seamless user experience, making it easy for potential clients or collaborators to navigate through the projects and learn about the specifics of each one.

## Task

You are tasked with creating a personal project showcase application based on a provided design mock-up. The app must include the following features:

A landing page displaying a list of projects.
A form that allows users to add new projects dynamically.
A detailed project view accessible via client-side routing.
A responsive design that matches or is largely inspired by the mock-up

## Component Tree
```
└── App
    ├── ProjectForm
    ├── SearchBar
    └── ProjectList
        └──ProjectCard
```

## Setup
Run the following commands to render the UI:
```
   npm install
   npm run dev

```
Ctrl + Click on the local host url to open the UI.
To terminate the UI rendering, go the open terminal and click Ctrl + C, then click Y to confirm.

## Notes

* I did try to use both Material UI and Tailwind but it was too overwhelming to incorporate for specific elements in the UI
* I'll try to brush up on CSS. I suck.
* I noticed that the search filter does not find the new project added to the state
* No errors on the console!

## Pending Improvements

* Styling (of course!)
* Once I become more familiar with state management, try to improve the UI to render the searched item even after it was just added
* Include unit testing using Jest