import { GREETINGS, MESSAGES } from '$features/dashboard/constants';
import { getRandomItemFromArray } from '$lib/utils';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({
  greeting: getRandomItemFromArray(GREETINGS),
  message: getRandomItemFromArray(MESSAGES)
});
