# Web Development Final Project - *HobbyHub*

Submitted by: **Bigyan Timalsina**

This web app: **A modern, feature-rich social media platform that allows users to create, share, and interact with posts. Users can add titles, content, and images to their posts, engage through upvotes and comments, and organize content through sorting and search functionality. The app features a sleek, responsive design with smooth animations and an intuitive user interface.**

Time spent: **14** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Web app includes a create form that allows the user to create posts**
  - Form requires users to add a post title
  - Forms should have the *option* for users to add: 
    - additional textual content
    - an image added as an external image URL
- [x] **Web app includes a home feed displaying previously created posts**
  - Web app must include home feed displaying previously created posts
  - By default, each post on the posts feed should show only the post's:
    - creation time
    - title 
    - upvotes count
  - Clicking on a post should direct the user to a new page for the selected post
- [x] **Users can view posts in different ways**
  - Users can sort posts by either:
    -  creation time
    -  upvotes count
  - Users can search for posts by title
- [x] **Users can interact with each post in different ways**
  - The app includes a separate post page for each created post when clicked, where any additional information is shown, including:
    - content
    - image
    - comments
  - Users can leave comments underneath a post on the post page
  - Each post includes an upvote button on the post page. 
    - Each click increases the post's upvotes count by one
    - Users can upvote any post any number of times

- [x] **A post that a user previously created can be edited or deleted from its post pages**
  - After a user creates a new post, they can go back and edit the post
  - A previously created post can be deleted from its post page

The following **optional** features are implemented:

- [x] **Web app displays a loading animation whenever data is being fetched**
- [x] **Users can customize the interface**
  - Modern, responsive design with smooth animations
  - Automatic dark/light mode support based on system preferences

The following **additional** features are implemented:

* [x] Ultra-modern UI design with professional aesthetics
* [x] Smooth staggered animations for posts and comments
* [x] Custom scrollbar styling
* [x] Comprehensive accessibility features (focus states, reduced motion support)

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='finalproject.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />


GIF created with ...  


## Notes

### Challenges Encountered

- **Design System Implementation**: Creating a cohesive design system with CSS custom properties required careful planning to ensure consistency across light and dark modes.

- **Animation Performance**: Balancing beautiful animations with performance, especially on mobile devices. Implemented staggered animations and optimized transitions using hardware-accelerated properties.

- **Responsive Layout**: Ensuring the masonry grid layout works flawlessly across all screen sizes while maintaining visual appeal required extensive testing and media query optimization.

- **Accessibility**: Implementing comprehensive accessibility features including focus states, reduced motion support, and high contrast mode while maintaining the modern aesthetic.

- **Cross-browser Compatibility**: Ensuring glassmorphism effects and backdrop filters work consistently across different browsers, particularly with Safari's webkit implementation.

## License

    Copyright 2025 Bigyan Timalsina

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.