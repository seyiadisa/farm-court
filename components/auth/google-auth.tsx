import { Button } from '../ui/button';

export default function GoogleAuth() {
  return (
    <div>
      {/* create a "login with google button" */}
      <Button
        variant={'outline'}
        className="w-full rounded bg-red-500 px-4 py-2 text-white"
      >
        Login with Google
      </Button>
    </div>
  );
}
