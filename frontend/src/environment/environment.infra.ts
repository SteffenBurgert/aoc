import {
  aocUrl,
  Environment,
  githubPathToYear,
  githubUrl,
  rawGithubPathToYear,
  rawGithubUrl
} from '../environment.interface';

export const environment: Environment = {
  production: true,
  baseUrl: '/backend/',
  aocUrl: aocUrl,
  githubUrl: githubUrl,
  rawGithubUrl: rawGithubUrl,
  githubPathToYear: githubPathToYear,
  rawGithubPathToYear: rawGithubPathToYear,
};
