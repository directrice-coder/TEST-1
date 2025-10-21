import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface Course {
  id: string;
  title: string;
  description: string;
  category?: string;
  duration?: string;
  level?: string;
  content: string;
  type: 'html' | 'jsx' | 'markdown';
}

const coursesDirectory = path.join(process.cwd(), 'courses');

export function getAllCourses(): Course[] {
  // Create courses directory if it doesn't exist
  if (!fs.existsSync(coursesDirectory)) {
    fs.mkdirSync(coursesDirectory, { recursive: true });
    return [];
  }

  const fileNames = fs.readdirSync(coursesDirectory);
  const courses = fileNames
    .filter(fileName => fileName.endsWith('.md') || fileName.endsWith('.html') || fileName.endsWith('.jsx'))
    .map(fileName => {
      const id = fileName.replace(/\.(md|html|jsx)$/, '');
      const fullPath = path.join(coursesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');

      let course: Course;

      if (fileName.endsWith('.md')) {
        const matterResult = matter(fileContents);
        course = {
          id,
          title: matterResult.data.title || id,
          description: matterResult.data.description || '',
          category: matterResult.data.category,
          duration: matterResult.data.duration,
          level: matterResult.data.level,
          content: matterResult.content,
          type: 'markdown'
        };
      } else if (fileName.endsWith('.html')) {
        const matterResult = matter(fileContents);
        course = {
          id,
          title: matterResult.data.title || id,
          description: matterResult.data.description || '',
          category: matterResult.data.category,
          duration: matterResult.data.duration,
          level: matterResult.data.level,
          content: matterResult.content || fileContents,
          type: 'html'
        };
      } else { // .jsx
        const matterResult = matter(fileContents);
        course = {
          id,
          title: matterResult.data.title || id,
          description: matterResult.data.description || '',
          category: matterResult.data.category,
          duration: matterResult.data.duration,
          level: matterResult.data.level,
          content: matterResult.content || fileContents,
          type: 'jsx'
        };
      }

      return course;
    });

  return courses;
}

export function getCourseById(id: string): Course | null {
  const courses = getAllCourses();
  return courses.find(course => course.id === id) || null;
}

export function getCoursesByCategory(category: string): Course[] {
  const courses = getAllCourses();
  return courses.filter(course => course.category === category);
}
