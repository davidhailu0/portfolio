import 'server-only';
import {
  certificationSchema,
  educationSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  skillGroupSchema,
} from './schema';
import { profile } from './profile';
import { projects } from './projects';
import { certifications, education, experiences, skillGroups } from './work';

/**
 * Validates every content module once, on the server, at startup/build time.
 * Keeping this out of the data modules means client components can import the
 * content without bundling Zod.
 */
export function assertContent() {
  profileSchema.parse(profile);
  projects.forEach((project) => projectSchema.parse(project));
  experiences.forEach((item) => experienceSchema.parse(item));
  skillGroups.forEach((group) => skillGroupSchema.parse(group));
  educationSchema.parse(education);
  certifications.forEach((item) => certificationSchema.parse(item));
}
