import { APP_COOKIES, NAVIGATION } from '$constants';

export const POST = async ({ cookies }) => {
  cookies.delete(APP_COOKIES.demoAuth, {
    path: NAVIGATION.index.path
  });

  return new Response(null, { status: 204 });
};
