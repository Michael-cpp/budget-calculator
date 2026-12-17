export const PERSON_1 = 1;
export const PERSON_2 = 2;
export const BOTH = 3;

// The names come from PERSON_1_NAME and PERSON_2_NAME in the .env file next to
// docker-compose.yml (see .env.example).
export const PEOPLE = {
  [PERSON_1]: import.meta.env.VITE_PERSON_1_NAME || 'Person 1',
  [PERSON_2]: import.meta.env.VITE_PERSON_2_NAME || 'Person 2',
};
